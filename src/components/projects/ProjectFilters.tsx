import { profile } from '../../data/profile';
import { projectTags } from '../../data/projects';
import { useLocale } from '../../hooks/useLocale';
import type { ProjectSearch } from '../../lib/project-search';

type ProjectFiltersProps = {
  search: ProjectSearch;
  updateSearch: (query: string) => void;
  updateFilter: (filter: Partial<ProjectSearch>) => void;
  finishEditing: () => void;
};

export function ProjectFilters({ search, updateSearch, updateFilter, finishEditing }: ProjectFiltersProps) {
  const { copy } = useLocale();

  return (
    <div className="project-filters" role="search" aria-label={copy.searchProjects}>
      <label className="project-search-label" htmlFor="project-search">{copy.searchProjects}</label>
      <input
        id="project-search"
        type="search"
        dir={search.q ? 'auto' : undefined}
        placeholder={copy.searchPlaceholder}
        value={search.q ?? ''}
        onChange={event => updateSearch(event.currentTarget.value)}
        onBlur={finishEditing}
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
  );
}
