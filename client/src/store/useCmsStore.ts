'use client';

import { create } from 'zustand';
import { api } from '@/lib/api';
import { CmsContent, DEFAULT_CMS_CONTENT } from '@/data/defaultCmsContent';

const LOCAL_STORAGE_KEY = 'nastea-cms-cache-v1';

interface CmsState {
  content: CmsContent;
  loaded: boolean;
  saving: boolean;
  lastSavedAt: string | null;
  error: string | null;
  fetchCms: () => Promise<void>;
  updateLocal: (updater: (prev: CmsContent) => CmsContent) => void;
  saveCms: (nextContent?: CmsContent) => Promise<boolean>;
  resetCms: () => Promise<boolean>;
}

function readLocalCache(): CmsContent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CmsContent>;
    return {
      ...DEFAULT_CMS_CONTENT,
      ...parsed,
      navLinks: { ...DEFAULT_CMS_CONTENT.navLinks, ...(parsed.navLinks || {}) },
    } as CmsContent;
  } catch {
    return null;
  }
}

function writeLocalCache(data: CmsContent) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // ignore storage quota errors
  }
}

export const useCmsStore = create<CmsState>((set, get) => ({
  content: DEFAULT_CMS_CONTENT,
  loaded: false,
  saving: false,
  lastSavedAt: null,
  error: null,

  fetchCms: async () => {
    const cached = readLocalCache();
    if (cached && !get().loaded) {
      set({ content: cached });
    }
    try {
      const res = await api.get<{ success: boolean; data: CmsContent }>('/cms');
      if (res.data?.success && res.data.data) {
        const merged: CmsContent = {
          ...DEFAULT_CMS_CONTENT,
          ...res.data.data,
          navLinks: {
            ...DEFAULT_CMS_CONTENT.navLinks,
            ...(res.data.data.navLinks || {}),
          },
        };
        writeLocalCache(merged);
        set({ content: merged, loaded: true, error: null });
        return;
      }
    } catch {
      // Fallback gracefully to cache or defaults
    }
    set({ loaded: true });
  },

  updateLocal: (updater) => {
    set((state) => {
      const updated = updater(state.content);
      writeLocalCache(updated);
      return { content: updated };
    });
  },

  saveCms: async (nextContent) => {
    const payload = nextContent || get().content;
    set({ saving: true, error: null });
    writeLocalCache(payload);
    set({ content: payload });

    try {
      const res = await api.put<{ success: boolean; data: CmsContent }>(
        '/cms',
        payload
      );
      if (res.data?.success && res.data.data) {
        writeLocalCache(res.data.data);
        set({
          content: res.data.data,
          saving: false,
          lastSavedAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          error: null,
        });
        return true;
      }
    } catch {
      set({
        saving: false,
        lastSavedAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
        error: 'Saved locally (backend API unreachable).',
      });
      return false;
    }
    set({ saving: false });
    return false;
  },

  resetCms: async () => {
    set({ saving: true, error: null });
    try {
      const res = await api.post<{ success: boolean; data: CmsContent }>(
        '/cms/reset'
      );
      if (res.data?.success && res.data.data) {
        writeLocalCache(res.data.data);
        set({
          content: res.data.data,
          saving: false,
          lastSavedAt: new Date().toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
          error: null,
        });
        return true;
      }
    } catch {
      // Fallback reset locally
    }
    writeLocalCache(DEFAULT_CMS_CONTENT);
    set({
      content: DEFAULT_CMS_CONTENT,
      saving: false,
      lastSavedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
    return true;
  },
}));
