import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { createServer } from 'http';
import jwt from 'jsonwebtoken';
import { nanoid } from 'nanoid';
import { WebSocketServer } from 'ws';
import { hashPassword, verifyPassword } from './password.js';
import { ensureDb, readDb, writeDb } from './storage.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';
const PORT = process.env.PORT || 4000;

ensureDb();
// Health check
app.get('/', (_req, res) => res.json({ ok: true, service: 'cicero-server' }));


function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET, { expiresIn: '7d' });
}

function authMiddleware(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Unauthorized' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  const { email, password, name } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Missing email or password' });
  const db = readDb();
  if (db.users.find(u => u.email === email)) return res.status(409).json({ error: 'Email already registered' });
  const user = { id: nanoid(), email, name: name || email.split('@')[0], password: await hashPassword(password), xp: 0, level: 1, streak: 0, badges: [] };
  db.users.push(user);
  writeDb(db);
  const token = signToken(user);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name, xp: user.xp, level: user.level, streak: user.streak, badges: user.badges } });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body || {};
  const db = readDb();
  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const ok = await verifyPassword(password, user.password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = signToken(user);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name, xp: user.xp, level: user.level, streak: user.streak, badges: user.badges } });
});

// OAuth lightweight endpoint (MVP): trusts client to provide verified email
app.post('/api/auth/oauth', (req, res) => {
  const { email, name = 'User', provider = 'google', providerId } = req.body || {};
  if (!email) return res.status(400).json({ error: 'Missing email' });
  const db = readDb();
  let user = db.users.find(u => u.email === email);
  if (!user) {
    user = { id: nanoid(), email, name, password: null, xp: 0, level: 1, streak: 0, badges: [], provider, providerId };
    db.users.push(user);
    writeDb(db);
  }
  const token = signToken(user);
  res.json({ token, user: { id: user.id, email: user.email, name: user.name, xp: user.xp, level: user.level, streak: user.streak, badges: user.badges } });
});

// Profile & progress
app.get('/api/profile', authMiddleware, (req, res) => {
  const db = readDb();
  const me = db.users.find(u => u.id === req.user.id);
  if (!me) return res.status(404).json({ error: 'Not found' });
  res.json({ id: me.id, email: me.email, name: me.name, xp: me.xp, level: me.level, streak: me.streak, badges: me.badges });
});

app.post('/api/progress', authMiddleware, (req, res) => {
  const { xpDelta = 10 } = req.body || {};
  const db = readDb();
  const me = db.users.find(u => u.id === req.user.id);
  if (!me) return res.status(404).json({ error: 'Not found' });
  me.xp += xpDelta;
  me.level = 1 + Math.floor(me.xp / 100);
  const today = new Date().toISOString().slice(0,10);
  if (me.lastProgressDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const y = yesterday.toISOString().slice(0,10);
    me.streak = me.lastProgressDate === y ? (me.streak || 0) + 1 : 1;
    me.lastProgressDate = today;
  }
  if (!me.badges.includes('First Steps') && me.xp >= 10) me.badges.push('First Steps');
  writeDb(db);
  res.json({ xp: me.xp, level: me.level, badges: me.badges });
});

// Daily challenges
app.get('/api/challenges/today', authMiddleware, (req, res) => {
  const db = readDb();
  const today = new Date().toISOString().slice(0,10);
  const challenge = db.challenges.find(c => c.date === today) || db.challenges[0];
  res.json(challenge);
});

// Breakout Rooms via WebSocket
const httpServer = createServer(app);
const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

const rooms = new Map(); // roomId -> Set of clients

function broadcast(roomId, data) {
  const clients = rooms.get(roomId);
  if (!clients) return;
  for (const ws of clients) {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(data));
    }
  }
}

wss.on('connection', (ws) => {
  ws.meta = { userId: null, roomId: null, name: 'Guest' };
  ws.on('message', (msg) => {
    try {
      const data = JSON.parse(msg.toString());
      if (data.type === 'join') {
        const { token, roomId } = data;
        try {
          const user = token ? jwt.verify(token, JWT_SECRET) : { id: nanoid(), name: 'Guest' };
          ws.meta.userId = user.id;
          ws.meta.name = user.name || 'Guest';
          ws.meta.roomId = roomId || 'lobby';
        } catch {
          ws.meta.roomId = roomId || 'lobby';
        }
        if (!rooms.has(ws.meta.roomId)) rooms.set(ws.meta.roomId, new Set());
        rooms.get(ws.meta.roomId).add(ws);
        broadcast(ws.meta.roomId, { type: 'system', message: `${ws.meta.name} joined`, roomId: ws.meta.roomId });
      }
      if (data.type === 'message') {
        if (ws.meta.roomId) broadcast(ws.meta.roomId, { type: 'message', from: ws.meta.name, text: data.text, ts: Date.now() });
      }
    } catch (e) {
      // ignore
    }
  });
  ws.on('close', () => {
    const { roomId, name } = ws.meta;
    if (roomId && rooms.has(roomId)) {
      rooms.get(roomId).delete(ws);
      broadcast(roomId, { type: 'system', message: `${name} left`, roomId });
      if (rooms.get(roomId).size === 0) rooms.delete(roomId);
    }
  });
});

httpServer.listen(PORT, () => {
  console.log(`Cicero server listening on http://localhost:${PORT}`);
});
