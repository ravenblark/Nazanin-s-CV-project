import { profile } from './profile';

export const projects = [
  {
    slug: 'f1-hub',
    glyph: 'race',
    owner: profile.slug,
    tags: ['formula-1', 'html', 'css', 'javascript'],
    tools: ['HTML', 'CSS', 'JavaScript'],
    repositoryUrl: 'https://github.com/ravenblark/F1-HUB',
    liveUrl: 'https://ravenblark.github.io/F1-HUB/',
  },
  {
    slug: 'gang-of-forty-shop',
    glyph: 'shop',
    owner: profile.slug,
    tags: ['storefront', 'react', 'typescript'],
    tools: ['React', 'TypeScript', 'REST API'],
    repositoryUrl: 'https://github.com/ravenblark/rate-limit-shop',
    liveUrl: 'https://rate-limit-shop.vercel.app/',
  },
] as const;

export type Project = (typeof projects)[number];
export type ProjectTag = Project['tags'][number];
export const projectTags = [...new Set<ProjectTag>(projects.flatMap<ProjectTag>(project => project.tags))];
