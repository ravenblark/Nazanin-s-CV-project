import { createContext, useContext, useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from './content';
import type { Locale } from './content';

const storageKey = 'nazanin-portfolio-language';

const LocaleContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
  copy: (typeof translations)[Locale];
} | null>(null);

function readLocale(): Locale {
  try {
    return localStorage.getItem(storageKey) === 'fa' ? 'fa' : 'en';
  } catch {
    return 'en';
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(readLocale);
  const copy = translations[locale];

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr';
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);

    try {
      localStorage.setItem(storageKey, locale);
    } catch {
      // The current selection still works when storage is unavailable.
    }
  }, [locale, copy]);

  return <LocaleContext.Provider value={{ locale, setLocale, copy }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error('LocaleProvider is required');
  return context;
}
