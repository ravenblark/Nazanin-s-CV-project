import { useLocale } from '../../hooks/useLocale';

export function LanguageSwitch() {
  const { copy, locale, setLocale } = useLocale();

  return (
    <div className="language-switch" role="group" aria-label={copy.language} dir="ltr">
      <button type="button" lang="en" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>English</button>
      <button type="button" lang="fa" dir="rtl" aria-pressed={locale === 'fa'} onClick={() => setLocale('fa')}>فارسی</button>
    </div>
  );
}
