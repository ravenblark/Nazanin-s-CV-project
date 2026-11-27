import { Link } from '@tanstack/react-router';
import { AppWindow } from '../components/Window';
import { NotesPreview } from '../components/NotesPreview';
import { ProjectPreview } from '../components/projects/ProjectPreview';
import { projects } from '../data/projects';
import { useLocale } from '../hooks/useLocale';
import avatar from '../avatar.png';

export function HomePage() {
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
