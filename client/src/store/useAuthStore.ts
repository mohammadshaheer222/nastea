'use client';

import { create } from 'zustand';
import { api } from '@/lib/api';
import type { User } from '@/types';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  fetchMe: () => Promise<void>;
  login: (email: string, password: string) => Promise<User>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<User>;
  logout: () => Promise<void>;
  setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  initialized: false,
  fetchMe: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get<{ success: boolean; user: User }>('/auth/me');
      set({ user: data.user, loading: false, initialized: true });
    } catch {
      set({ user: null, loading: false, initialized: true });
    }
  },
  login: async (email, password) => {
    const { data } = await api.post<{ success: boolean; user: User }>('/auth/login', {
      email,
      password,
    });
    set({ user: data.user, initialized: true });
    return data.user;
  },
  register: async (payload) => {
    const { data } = await api.post<{ success: boolean; user: User }>(
      '/auth/register',
      payload
    );
    set({ user: data.user, initialized: true });
    return data.user;
  },
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      set({ user: null });
    }
  },
  setUser: (user) => set({ user }),
}));
