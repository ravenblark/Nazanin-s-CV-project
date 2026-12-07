import { useEffect, useRef, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useLocale } from '../../hooks/useLocale';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeSwitch } from './ThemeSwitch';

export function SiteHeader({ pathname }: { pathname: string }) {
  const { copy } = useLocale();
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuToggle.current?.focus();
  }

  return (
    <header className="menubar" onKeyDown={event => {
      if (event.key === 'Escape' && menuOpen) {
        event.preventDefault();
        closeMenu();
      }
    }}>
      <Link to="/" className="brand" data-home onClick={() => setMenuOpen(false)}>
        <img className="brand-logo" src={import.meta.env.BASE_URL + 'logo.svg'} width="36" height="33" alt="" />
        <span>{copy.pageTitle}</span>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        ref={menuToggle}
        aria-label={copy.menu}
        aria-controls="site-menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(open => !open)}
      >
        <span className="menu-toggle-icon" aria-hidden="true"><i /><i /><i /></span>
        <span className="menu-toggle-label">{copy.menu}</span>
      </button>
      <div className="header-controls" id="site-menu" data-open={menuOpen}>
        <nav aria-label={copy.siteNavigation} className="menu">
          <Link to="/" onClick={closeMenu} activeOptions={{ exact: true }}>{copy.home}</Link>
          <Link to="/team" onClick={closeMenu} activeOptions={{ exact: true }}>{copy.profile}</Link>
          <Link to="/team/nazanin" onClick={closeMenu}>{copy.cv}</Link>
          <Link to="/projects" onClick={closeMenu}>{copy.projects}</Link>
          <Link to="/blog" onClick={closeMenu}>{copy.notes}</Link>
        </nav>
        <LanguageSwitch />
        <ThemeSwitch />
      </div>
    </header>
  );
}
