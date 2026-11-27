import { Link } from '@tanstack/react-router';
import type { Project } from '../../data/projects';
import { useLocale } from '../../hooks/useLocale';
import { Icon } from '../Icon';

export function ProjectTags({ project }: { project: Project }) {
  const { copy } = useLocale();
  return (
    <ul className="tags project-card-tags" aria-label={copy.projectTag}>
      {project.tags.map(tag => <li key={tag}><bdi>{copy.projectTagLabels[tag]}</bdi></li>)}
    </ul>
  );
}

export function ProjectPreview({ project, showMetadata = false }: { project: Project; showMetadata?: boolean }) {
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
