import { create } from 'zustand';

export type Locale = 'it' | 'en';

type AppState = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  /** Below the docking breakpoint: the rail as an overlay drawer, closed until asked. */
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
};

export const useAppStore = create<AppState>((set) => ({
  locale: 'it',
  setLocale: (locale) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('segno-locale', locale);
    }
    set({ locale });
  },
  drawerOpen: false,
  setDrawerOpen: (open) => set({ drawerOpen: open }),
}));
