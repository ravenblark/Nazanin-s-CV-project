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
      <p>{copy.builtBy} <Link to="/team/nazanin" className="text-link">{copy.name}</Link></p>
      {project.liveUrl && <a className="button" href={project.liveUrl}>{copy.visitSite}</a>}
    </SingleWindow>
  );
}
