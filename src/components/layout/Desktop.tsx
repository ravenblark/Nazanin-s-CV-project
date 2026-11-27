import { useEffect, useRef } from 'react';
import { Link, Outlet, useRouterState } from '@tanstack/react-router';
import { profile } from '../../data/profile';
import { projects } from '../../data/projects';
import { useLocale } from '../../hooks/useLocale';
import { Icon } from '../Icon';
import { SiteHeader } from './SiteHeader';

export function Desktop() {
  const { copy } = useLocale();
  const pathname = useRouterState({ select: state => state.location.pathname });
  const previousPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="desktop">
      <a className="skip-link" href="#window-area">{copy.skipLink}</a>
      <SiteHeader pathname={pathname} />

      <div className="workspace">
        <nav className="desktop-icons" aria-label={copy.desktopIcons}>
          {projects.map(project => (
            <Link
              key={project.slug}
              to="/projects/$slug"
              params={{ slug: project.slug }}
              activeOptions={{ exact: true }}
            >
              <Icon name={project.glyph} />
              <span dir="auto">{copy.projectDetails[project.slug].title}</span>
            </Link>
          ))}
          <Link to="/contact" activeOptions={{ exact: true }}><Icon name="contact" /><span>{copy.contact}</span></Link>
          <Link to="/blog" activeOptions={{ exact: true }}><Icon name="notes" /><span>{copy.notes}</span></Link>
        </nav>
        <main id="window-area" className="window-area" ref={main} tabIndex={-1}>
          <Outlet />
        </main>
      </div>

      <footer className="footbar">
        <span>{copy.name}</span>
        <div>
          <Link to="/contact">{copy.contact}</Link>
          <a href={profile.github} lang="en" dir="ltr">GitHub</a>
        </div>
      </footer>
    </div>
  );
}
