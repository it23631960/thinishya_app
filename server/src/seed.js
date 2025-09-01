import { hashPassword } from './password.js';
import { ensureDb, readDb, writeDb } from './storage.js';

async function seed() {
  ensureDb();
  const db = readDb();
  if (db.users.length === 0) {
    const password = await hashPassword('demo1234');
    db.users.push({ id: 'u_demo', email: 'demo@cicero.app', name: 'Demo User', password, xp: 50, level: 1, streak: 3, badges: ['First Steps'] });
  }
  const today = new Date();
  const days = 5;
  db.challenges = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const date = d.toISOString().slice(0,10);
    db.challenges.push({
      id: `c_${date}`,
      date,
      title: i === 0 ? '30-Second Elevator Pitch' : `Daily Prompt ${i+1}`,
      description: i === 0 ? 'Pitch your project in 30 seconds focusing on clarity and impact.' : 'Share a 60-second story about a lesson you learned.',
      xp: 10
    });
  }
  writeDb(db);
  console.log('Seeded DB with demo user and challenges');
}

seed();
