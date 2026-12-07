import { getRouteApi, Link } from '@tanstack/react-router';
import { Icon } from '../components/Icon';
import { ProjectTags } from '../components/projects/ProjectPreview';
import { SingleWindow } from '../components/Window';
import { projects } from '../data/projects';
import { useLocale } from '../hooks/useLocale';
import { NotFoundPage } from './NotFoundPage';

const projectRoute = getRouteApi('/projects/$slug');

export function ProjectDetailPage() {
  const { copy } = useLocale();
  const { slug } = projectRoute.useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <NotFoundPage />;
  const details = copy.projectDetails[project.slug];

  return (
    <SingleWindow title={details.title} tone="mint">
      <div className={'project-art project-art--large project-art--' + project.glyph}>
        <Icon name={project.glyph} />
      </div>
      <p className="role">{details.category}</p>
      <p>{details.description}</p>
      <ProjectTags project={project} />
      <div className="project-detail-sections">
        <section className="project-detail-section">
          <h3>{copy.projectProblem}</h3>
          <p>{details.problem}</p>
        </section>
        <section className="project-detail-section">
          <h3>{copy.projectSolution}</h3>
          <p>{details.solution}</p>
        </section>
        <section className="project-detail-section">
          <h3>{copy.projectTools}</h3>
          <ul className="tags project-tools">
            {project.tools.map(tool => <li key={tool} lang="en" dir="ltr">{tool}</li>)}
          </ul>
        </section>
        <section className="project-detail-section">
          <h3>{copy.projectLearning}</h3>
          <p>{details.learning}</p>
        </section>
        <section className="project-detail-section project-detail-creator">
          <h3>{copy.builtBy}</h3>
          <p><Link to="/team/nazanin" className="text-link">{copy.name}</Link></p>
        </section>
      </div>
      <div className="project-detail-links">
        {project.repositoryUrl && <a className="button button--quiet" href={project.repositoryUrl} target="_blank" rel="noreferrer">{copy.viewRepository}</a>}
        {project.liveUrl && <a className="button" href={project.liveUrl} target="_blank" rel="noreferrer">{copy.visitSite}</a>}
      </div>
    </SingleWindow>
  );
}
