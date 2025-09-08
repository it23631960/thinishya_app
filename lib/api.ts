import Constants from 'expo-constants';
export type LoginResponse = { token: string; user: any };

export function resolveApiBaseUrl() {
  // Force mobile platforms to use computer's IP
  if (Constants.platform?.ios || Constants.platform?.android) {
    return 'http://172.28.0.219:4000';
  }
  // 1) Explicit env wins
  const env = process.env.EXPO_PUBLIC_API_URL;
  if (env) return env;

  // 2) app.json extra (set as expo.extra.apiUrl)
  const extra: any = (Constants as any).expoConfig?.extra || (Constants as any).manifest2?.extra || {};
  if (extra.apiUrl) return extra.apiUrl;

  // 3) Derive from Metro hostUri (works in Expo Go on device)
  const hostUri: string | undefined = (Constants as any).expoConfig?.hostUri || (extra?.expoGo?.developerHost) || undefined;
  if (hostUri) {
    const host = hostUri.split(':')[0];
    return `http://${host}:4000`;
  }

  // 4) Web fallback
  if (typeof window !== 'undefined' && (window as any).location) {
    const host = window.location.hostname;
    return `http://${host}:4000`;
  }

  return 'http://localhost:4000';
}

const BASE_URL = resolveApiBaseUrl();

async function request(path: string, options: RequestInit = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || 'Request failed');
  return res.json();
}

export const api = {
  login(email: string, password: string) {
    return request('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }) as Promise<LoginResponse>;
  },
  register(email: string, password: string, name?: string) {
    return request('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password, name }) }) as Promise<LoginResponse>;
  },
  me(token: string) {
    return request('/api/profile', { headers: { Authorization: `Bearer ${token}` } });
  },
  today(token: string) {
    return request('/api/challenges/today', { headers: { Authorization: `Bearer ${token}` } });
  },
  progress(token: string, xpDelta = 10) {
    return request('/api/progress', { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify({ xpDelta }) });
  }
};
