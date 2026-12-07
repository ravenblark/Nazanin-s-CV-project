import { createContext } from 'react';
import type { Locale, translations } from '../i18n';

export type Theme = 'light' | 'dark';

export const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  copy: (typeof translations)[Locale];
} | null>(null);
