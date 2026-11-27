import { useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from '../i18n';
import type { Locale } from '../i18n';
import { LocaleContext } from './locale-context';

const storageKey = 'nazanin-portfolio-language';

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
