import { useRef } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { projects } from '../data/projects';
import { matchesProject } from '../lib/project-search';
import type { ProjectSearch } from '../lib/project-search';

const projectsRoute = getRouteApi('/projects');

export function useProjectFilters() {
  const search = projectsRoute.useSearch();
  const navigate = projectsRoute.useNavigate();
  const editing = useRef(false); //useRef caz we don't need a re-render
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

  function finishEditing() {
    editing.current = false;
  }

  return { search, visibleProjects, updateSearch, updateFilter, clearFilters, finishEditing };
}
