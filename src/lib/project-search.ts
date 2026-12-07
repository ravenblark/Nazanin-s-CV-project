import { profile } from '../data/profile';
import { projectTags } from '../data/projects';
import type { Project, ProjectTag } from '../data/projects';
import { translations } from '../i18n';

export type ProjectSearch = {
  q?: string;
  member?: Project['owner'];
  tag?: ProjectTag;
};

export function validateProjectSearch(search: Record<string, unknown>): ProjectSearch {
  const query = search.q;
  return {
    q: typeof query === 'string' || typeof query === 'number' || typeof query === 'boolean'
      ? String(query) || undefined
      : undefined,
    member: search.member === profile.slug ? profile.slug : undefined,
    tag: projectTags.find(tag => tag === search.tag),
  };
}

function normalize(value: string) {
  return value
    .normalize('NFKC')
    .toLowerCase()
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/\u200c/g, ' ');
}

export function matchesProject(project: Project, search: ProjectSearch) {
  if (search.member && project.owner !== search.member) return false;
  if (search.tag && !project.tags.some(tag => tag === search.tag)) return false;

  const query = normalize(search.q ?? '').trim();
  if (!query) return true;

  const labels = Object.values(translations).flatMap(copy => {
    const { title, category, description, problem, solution, learning } = copy.projectDetails[project.slug];
    return [title, category, description, problem, solution, learning, copy.name, ...project.tools, ...project.tags.map(tag => copy.projectTagLabels[tag])];
  });
  const searchable = normalize([project.slug, ...project.tags, ...labels].join(' '));
  return query.split(/\s+/).every(word => searchable.includes(word));
}
