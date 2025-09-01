import { api } from '@/lib/api';
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type User = { id: string; email: string; name: string; xp: number; level: number; streak: number; badges: string[] };
type AuthState = { token: string | null; user: User | null; loading: boolean };

type AuthContextType = AuthState & {
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ token: null, user: null, loading: true });

  useEffect(() => {
    (async () => {
      const token = await AsyncStorage.getItem('cicero.token');
      if (token) {
        try {
          const user = await api.me(token);
          setState({ token, user, loading: false });
        } catch {
          setState({ token: null, user: null, loading: false });
        }
      } else setState(s => ({ ...s, loading: false }));
    })();
  }, []);

  const value = useMemo<AuthContextType>(() => ({
    ...state,
    login: async (email, password) => {
      const { token, user } = await api.login(email, password);
      await AsyncStorage.setItem('cicero.token', token);
      setState({ token, user, loading: false });
    },
    register: async (email, password, name) => {
      const { token, user } = await api.register(email, password, name);
      await AsyncStorage.setItem('cicero.token', token);
      setState({ token, user, loading: false });
    },
    logout: async () => {
      await AsyncStorage.removeItem('cicero.token');
      setState({ token: null, user: null, loading: false });
    },
    refresh: async () => {
      if (!state.token) return;
      const user = await api.me(state.token);
      setState(s => ({ ...s, user }));
    },
  }), [state]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
