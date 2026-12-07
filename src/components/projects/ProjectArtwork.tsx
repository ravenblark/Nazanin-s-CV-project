import type { Project } from '../../data/projects';
import { useLocale } from '../../hooks/useLocale';
import { Icon } from '../Icon';

export function ProjectArtwork({ project, large = false }: { project: Project; large?: boolean }) {
  const { copy } = useLocale();
  const title = copy.projectDetails[project.slug].title;
  const imageUrl: string | null = project.imageUrl;
  const className = `project-art project-art--${project.glyph}${large ? ' project-art--large' : ''}${imageUrl ? ' project-art--image' : ''}`;

  return (
    <div className={className}>
      {imageUrl ? (
        <img
          className="project-art-image"
          src={import.meta.env.BASE_URL + imageUrl}
          alt={copy.projectImageAlt(title)}
          width={project.imageWidth}
          height={project.imageHeight}
          loading={large ? 'eager' : 'lazy'}
          decoding="async"
        />
      ) : <Icon name={project.glyph} />}
    </div>
  );
}
