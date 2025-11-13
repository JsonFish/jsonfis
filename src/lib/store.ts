'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 主题状态
interface ThemeState {
  darkTheme: boolean;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    set => ({
      darkTheme: true,
      toggleTheme: () => set(state => ({ darkTheme: !state.darkTheme })),
    }),
    {
      name: 'theme-storage',
    }
  )
);

// 用户状态
interface UserState {
  username: string;
  avatar: string;
  setUser: (username: string, avatar: string) => void;
  logOut: () => void;
}

export const useUserStore = create<UserState>()(
  persist(
    set => ({
      username: '',
      avatar: '',
      setUser: (username: string, avatar: string) => set({ username, avatar }),
      logOut: () => set({ username: '', avatar: '' }),
    }),
    {
      name: 'user-storage',
    }
  )
);
