import { createContext } from 'react';
import type { Locale, translations } from '../i18n';

export const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: (typeof translations)[Locale];
} | null>(null);
