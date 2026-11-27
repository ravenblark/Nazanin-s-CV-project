import { ProjectFilters } from '../components/projects/ProjectFilters';
import { ProjectPreview } from '../components/projects/ProjectPreview';
import { SingleWindow } from '../components/Window';
import { useLocale } from '../hooks/useLocale';
import { useProjectFilters } from '../hooks/useProjectFilters';

export function ProjectsPage() {
  const { copy } = useLocale();
  const { search, visibleProjects, updateSearch, updateFilter, clearFilters, finishEditing } = useProjectFilters();

  return (
    <SingleWindow title={copy.projects} tone="mint" wide>
      <ProjectFilters
        search={search}
        updateSearch={updateSearch}
        updateFilter={updateFilter}
        finishEditing={finishEditing}
      />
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
