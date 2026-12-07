import { useLocale } from '../../hooks/useLocale';

export function ThemeSwitch() {
  const { copy, theme, setTheme } = useLocale();

  return (
    <div className="theme-switch" role="group" aria-label={copy.theme} dir="ltr">
      <button type="button" aria-pressed={theme === 'light'} onClick={() => setTheme('light')}>
        <span aria-hidden="true">☼</span>{copy.lightMode}
      </button>
      <button type="button" aria-pressed={theme === 'dark'} onClick={() => setTheme('dark')}>
        <span aria-hidden="true">☾</span>{copy.darkMode}
      </button>
    </div>
  );
}
