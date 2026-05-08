import { create } from 'zustand';

const getInitialTheme = () => {
  const saved = localStorage.getItem('sui-suto-theme');
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

export const useThemeStore = create((set) => ({
  theme: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      localStorage.setItem('sui-suto-theme', newTheme);
      document.documentElement.classList.toggle('dark', newTheme === 'dark');
      return { theme: newTheme };
    }),
  initTheme: () =>
    set((state) => {
      document.documentElement.classList.toggle('dark', state.theme === 'dark');
      return state;
    }),
}));
