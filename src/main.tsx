import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  createRootRoute, createRoute, createRouter, Link, Outlet,
  RouterProvider, useRouterState,
} from '@tanstack/react-router';
import { profile, projects, projectTags } from './content';
import type { Project } from './content';
import { LocaleProvider, useLocale } from './locale';
import { matchesProject, validateProjectSearch } from './project-search';
import type { ProjectSearch } from './project-search';
import avatar from './avatar.png';
import './styles.css';

function Icon({ name }: { name: string }) {
  return <span className={'pixel-icon pixel-icon--' + name} aria-hidden="true" />;
}

function LanguageSwitch() {
  const { copy, locale, setLocale } = useLocale();

  return (
    <div className="language-switch" role="group" aria-label={copy.language} dir="ltr">
      <button type="button" lang="en" aria-pressed={locale === 'en'} onClick={() => setLocale('en')}>English</button>
      <button type="button" lang="fa" dir="rtl" aria-pressed={locale === 'fa'} onClick={() => setLocale('fa')}>فارسی</button>
    </div>
  );
}

function Desktop() {
  const { copy } = useLocale();
  const pathname = useRouterState({ select: state => state.location.pathname });
  const previousPath = useRef(pathname);
  const main = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    if (!menuOpen) return;
    setMenuOpen(false);
    menuToggle.current?.focus();
  }

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    setMenuOpen(false);
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="desktop">
      <a className="skip-link" href="#window-area">{copy.skipLink}</a>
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
        </div>
      </header>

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

function AppWindow({ title, tone = 'lilac', children }: {
  title: string;
  tone?: 'lilac' | 'mint' | 'blush';
  children: ReactNode;
}) {
  return (
    <section className={'window window--' + tone}>
      <div className="titlebar">
        <div className="window-dots" aria-hidden="true"><i /><i /><i /></div>
        <h2 dir="auto">{title}</h2>
      </div>
      <div className="window-content">{children}</div>
    </section>
  );
}

function ProjectTags({ project }: { project: Project }) {
  const { copy } = useLocale();
  return (
    <ul className="tags project-card-tags" aria-label={copy.projectTag}>
      {project.tags.map(tag => <li key={tag}><bdi>{copy.projectTagLabels[tag]}</bdi></li>)}
    </ul>
  );
}

function ProjectPreview({ project, showMetadata = false }: { project: Project; showMetadata?: boolean }) {
  const { copy } = useLocale();
  const details = copy.projectDetails[project.slug];
  return (
    <Link to="/projects/$slug" params={{ slug: project.slug }} className="project-card">
      <div className={'project-art project-art--' + project.glyph}>
        <Icon name={project.glyph} />
      </div>
      <div className="project-label">
        <h3><bdi>{details.title}</bdi></h3>
        <p>{details.category}</p>
        {showMetadata && (
          <>
            <ProjectTags project={project} />
            <p>{copy.builtBy} {copy.shortName}</p>
          </>
        )}
      </div>
    </Link>
  );
}

function NotesPreview({ full = false }: { full?: boolean }) {
  const { copy } = useLocale();
  return (
    <>
      <p className="note-status">{full ? copy.notesOverview : copy.notesPreview}</p>
      <ul className="note-list">
        {copy.draftTopics.slice(0, full ? undefined : 2).map(topic => <li key={topic}>{topic}</li>)}
      </ul>
      {!full && <Link to="/blog" className="text-link">{copy.openNotes}</Link>}
    </>
  );
}

function Home() {
  const { copy } = useLocale();
  return (
    <>
      <h1 className="sr-only">{copy.portfolioTitle}</h1>
      <div className="home-windows">
        <div className="intro">
          <AppWindow title={copy.greeting}>
            <div className="intro-layout">
              <div className="portrait"><img src={avatar} width="96" height="96" alt="" /></div>
              <div>
                <p className="home-name">{copy.name}</p>
                <p className="role">{copy.role}</p>
                <p>{copy.intro}</p>
                <Link to="/team/nazanin" className="button">{copy.viewCv}</Link>
              </div>
            </div>
            <p className="desktop-hint">{copy.desktopHint}</p>
          </AppWindow>
        </div>
        <AppWindow title={copy.featured} tone="mint">
          <div className="project-grid">
            {projects.map(project => <ProjectPreview key={project.slug} project={project} />)}
          </div>
        </AppWindow>
        <AppWindow title={copy.latestNotes} tone="blush"><NotesPreview /></AppWindow>
      </div>
    </>
  );
}

function SingleWindow({ title, tone, children, wide = false }: {
  title: string;
  tone?: 'lilac' | 'mint' | 'blush';
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <div className={wide ? 'single-window single-window--wide' : 'single-window'}>
      <h1 className="sr-only">{title}</h1>
      <AppWindow title={title} tone={tone}>{children}</AppWindow>
    </div>
  );
}

function SoloProfile() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.myProfile}>
      <h3>{copy.name}</h3>
      <p>{copy.soloIntro}</p>
      <Link to="/team/nazanin" className="button">{copy.viewCv}</Link>
    </SingleWindow>
  );
}

function Resume() {
  const { copy, locale } = useLocale();
  const { year, totalYears } = profile.degree;
  const number = new Intl.NumberFormat(locale === 'fa' ? 'fa-IR' : 'en');
  const years = Array.from({ length: totalYears }, (_, index) => index + 1);
  const pdfName = `nazanin-narges-zhaleh-cv-${locale}.pdf`;

  return (
    <SingleWindow title={copy.myCv} wide>
      <div className="resume-layout">
        <section className="resume-identity" aria-labelledby="resume-name">
          <div className="portrait resume-portrait"><img src={avatar} width="144" height="144" alt="" /></div>
          <h3 id="resume-name">{copy.name}</h3>
          <p className="role">{copy.role}</p>
          <a className="button resume-download" href={import.meta.env.BASE_URL + 'cv/' + pdfName} download={pdfName}>
            {copy.downloadCv}
          </a>
          <ul className="resume-contact">
            <li>
              <a className="text-link" href={'mailto:' + profile.email}>
                <span className="resume-screen-label">{copy.emailMe}</span>
                <span className="resume-print-only" lang="en" dir="ltr">{profile.email}</span>
              </a>
            </li>
            <li>
              <a className="text-link" href={profile.github} lang="en" dir="ltr">
                <span className="resume-screen-label">GitHub</span>
                <span className="resume-print-only">{profile.github.replace('https://', '')}</span>
              </a>
            </li>
          </ul>
        </section>

        <div className="resume-details">
          <section className="resume-section">
            <h3>{copy.aboutMe}</h3>
            <p>{copy.cvIntro}</p>
          </section>

          <section className="resume-section">
            <h3>{copy.skills}</h3>
            <ul className="tags">{profile.skills.map(skill => <li key={skill} lang="en" dir="ltr">{skill}</li>)}</ul>
          </section>

          <section className="resume-section">
            <h3>{copy.education}</h3>
            <div className="degree-card">
              <p className="degree-name">{copy.degreeName}</p>
              <p className="degree-university">{copy.university} · {copy.degreeDates}</p>
              <p className="degree-progress">{copy.currentStudyYear(number.format(year), number.format(totalYears))}</p>
              <ol className="study-track" aria-label={copy.studyProgress}>
                {years.map(studyYear => (
                  <li key={studyYear} aria-current={studyYear === year ? 'step' : undefined} data-reached={studyYear <= year}>
                    {copy.studyYear(number.format(studyYear))}
                  </li>
                ))}
              </ol>
            </div>
            <h4>{copy.certificates}</h4>
            <ul className="resume-list">
              {copy.training.map(training => <li key={training}>{training}</li>)}
            </ul>
          </section>

          <section className="resume-section">
            <h3>{copy.languages}</h3>
            <ul className="tags">{copy.spokenLanguages.map(language => <li key={language}>{language}</li>)}</ul>
          </section>

          <section className="resume-section">
            <h3>{copy.cvProjects}</h3>
            <div className="project-grid resume-project-grid">
              {projects.map(project => <ProjectPreview key={project.slug} project={project} />)}
            </div>
            <ul className="resume-list resume-print-only">
              {projects.map(project => {
                const details = copy.projectDetails[project.slug];
                return (
                  <li key={project.slug}>
                    <strong><bdi>{details.title}</bdi></strong>
                    <p>{details.description}</p>
                    {project.liveUrl && <a href={project.liveUrl}>{copy.visitSite}</a>}
                  </li>
                );
              })}
            </ul>
          </section>

          <section className="resume-section resume-writing">
            <h3>{copy.cvWriting}</h3>
            <NotesPreview />
          </section>
        </div>
      </div>
    </SingleWindow>
  );
}

function Projects() {
  const { copy } = useLocale();
  const search = projectsRoute.useSearch();
  const navigate = projectsRoute.useNavigate();
  const editing = useRef(false);
  const visibleProjects = projects.filter(project => matchesProject(project, search));

  function updateSearch(q: string) {
    void navigate({
      search: previous => ({ ...previous, q: q || undefined }),
      replace: editing.current,
      resetScroll: false,
    });
    editing.current = true;
  }

  function updateFilter(filter: Partial<ProjectSearch>) {
    editing.current = false;
    void navigate({ search: previous => ({ ...previous, ...filter }), resetScroll: false });
  }

  function clearFilters() {
    editing.current = false;
    void navigate({ search: {}, resetScroll: false });
  }

  return (
    <SingleWindow title={copy.projects} tone="mint" wide>
      <div className="project-filters" role="search" aria-label={copy.searchProjects}>
        <label className="project-search-label" htmlFor="project-search">{copy.searchProjects}</label>
        <input
          id="project-search"
          type="search"
          dir={search.q ? 'auto' : undefined}
          placeholder={copy.searchPlaceholder}
          value={search.q ?? ''}
          onChange={event => updateSearch(event.currentTarget.value)}
          onBlur={() => { editing.current = false; }}
        />
        <fieldset className="project-filter-group">
          <legend>{copy.projectOwner}</legend>
          <button type="button" aria-pressed={!search.member} onClick={() => updateFilter({ member: undefined })}>
            {copy.allCreators}
          </button>
          <button
            type="button"
            data-member={profile.slug}
            aria-pressed={search.member === profile.slug}
            onClick={() => updateFilter({ member: profile.slug })}
          >
            {copy.shortName}
          </button>
        </fieldset>
        <fieldset className="project-filter-group">
          <legend>{copy.projectTag}</legend>
          <button type="button" aria-pressed={!search.tag} onClick={() => updateFilter({ tag: undefined })}>
            {copy.allTags}
          </button>
          {projectTags.map(tag => (
            <button
              key={tag}
              type="button"
              data-tag={tag}
              aria-pressed={search.tag === tag}
              onClick={() => updateFilter({ tag: search.tag === tag ? undefined : tag })}
            >
              {copy.projectTagLabels[tag]}
            </button>
          ))}
        </fieldset>
      </div>
      <div className="project-results">
        <div className="project-results-summary">
          <p role="status">{copy.projectCount(visibleProjects.length)}</p>
          <button type="button" className="project-clear" disabled={!search.q && !search.member && !search.tag} onClick={clearFilters}>
            {copy.clearFilters}
          </button>
        </div>
        {visibleProjects.length ? (
          <div className="project-grid">
            {visibleProjects.map(project => <ProjectPreview key={project.slug} project={project} showMetadata />)}
          </div>
        ) : <p className="project-empty">{copy.noProjects}</p>}
      </div>
    </SingleWindow>
  );
}

function ProjectWindow() {
  const { copy } = useLocale();
  const { slug } = projectRoute.useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <MissingPage />;
  const details = copy.projectDetails[project.slug];

  return (
    <SingleWindow title={details.title} tone="mint">
      <div className={'project-art project-art--large project-art--' + project.glyph}>
        <Icon name={project.glyph} />
      </div>
      <p className="role">{details.category}</p>
      <p>{details.description}</p>
      <ProjectTags project={project} />
      <p>{copy.builtBy} <Link to="/team/nazanin" className="text-link">{copy.name}</Link></p>
      {project.liveUrl && <a className="button" href={project.liveUrl}>{copy.visitSite}</a>}
    </SingleWindow>
  );
}

function Contact() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.contact} tone="blush">
      <p>{copy.contactIntro}</p>
      <div className="contact-links">
        <a className="button" href={'mailto:' + profile.email}>{copy.emailMe}</a>
        <a className="button button--quiet" href={profile.github} lang="en" dir="ltr">GitHub</a>
      </div>
    </SingleWindow>
  );
}

function Blog() {
  const { copy } = useLocale();
  return <SingleWindow title={copy.notes} tone="blush"><NotesPreview full /></SingleWindow>;
}

function MissingPage() {
  const { copy } = useLocale();
  return (
    <SingleWindow title={copy.notFound}>
      <p>{copy.missingAddress}</p>
      <Link to="/" className="button">{copy.returnHome}</Link>
    </SingleWindow>
  );
}

const rootRoute = createRootRoute({ component: Desktop, notFoundComponent: MissingPage });
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home });
const profileRoute = createRoute({ getParentRoute: () => rootRoute, path: '/team', component: SoloProfile });
const resumeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/team/nazanin', component: Resume });
const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects',
  validateSearch: validateProjectSearch,
  component: Projects,
});
const projectRoute = createRoute({ getParentRoute: () => rootRoute, path: '/projects/$slug', component: ProjectWindow });
const contactRoute = createRoute({ getParentRoute: () => rootRoute, path: '/contact', component: Contact });
const blogRoute = createRoute({ getParentRoute: () => rootRoute, path: '/blog', component: Blog });
const router = createRouter({ routeTree: rootRoute.addChildren([
  homeRoute, profileRoute, resumeRoute, projectsRoute, projectRoute, contactRoute, blogRoute,
]) });

declare module '@tanstack/react-router' {
  interface Register { router: typeof router }
}

const container = document.getElementById('root');
if (!container) throw new Error('Portfolio root element is missing');
createRoot(container).render(<LocaleProvider><RouterProvider router={router} /></LocaleProvider>);
