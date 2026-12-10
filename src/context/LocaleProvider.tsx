import { useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { translations } from '../i18n';
import type { Locale } from '../i18n';
import { LocaleContext } from './locale-context';
import type { Theme } from './locale-context';

const localeStorageKey = 'nazanin-portfolio-language';
const themeStorageKey = 'nazanin-portfolio-theme';

function readLocale(): Locale {
  try {
    return localStorage.getItem(localeStorageKey) === 'fa' ? 'fa' : 'en';
  } catch {
    return 'en';
  }
}

function readTheme(): Theme {
  try {
    return localStorage.getItem(themeStorageKey) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState(readLocale); //Lazy Initialization
  const [theme, setTheme] = useState(readTheme);
  const copy = translations[locale];

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'fa' ? 'rtl' : 'ltr'; //<html lang=locale dir=rtl/ltr>
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute('content', copy.pageDescription);

    try {
      localStorage.setItem(localeStorageKey, locale);
    } catch {
      // The current selection still works when storage is unavailable.
    }
  }, [locale, copy]);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // The current theme still works when storage is unavailable.
    }
  }, [theme]);

  return <LocaleContext.Provider value={{ locale, setLocale, theme, setTheme, copy }}>{children}</LocaleContext.Provider>;
}
