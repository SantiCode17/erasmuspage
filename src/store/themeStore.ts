import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeState {
  isDark: boolean;
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
  initTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: false,
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
      setTheme: (isDark) => set({ isDark }),
      initTheme: () => {
        // Check system preference
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        const stored = localStorage.getItem('theme-storage');
        
        if (stored) {
          const parsed = JSON.parse(stored);
          set({ isDark: parsed.state?.isDark ?? prefersDark });
        } else {
          set({ isDark: prefersDark });
        }
      },
    }),
    {
      name: 'theme-storage',
    }
  )
);
