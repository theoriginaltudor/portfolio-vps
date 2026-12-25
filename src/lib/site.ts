import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export const contact = {
  email: 'caserutudor@yahoo.com',
  phone: '+45 91 84 30 38',
  linkedin: 'https://www.linkedin.com/in/tudor-caseru-9014b2129/',
  github: 'https://github.com/theoriginaltudor',
};

/** The colours a page wears when it is not about one project. */
export const home = { field: '#f6bd3a', ink: '#12403d' };

export async function getProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Prefixes a root path with the base the site is deployed under. */
export function href(path: string): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + path;
}

export const projectHref = (project: Project) =>
  href(`/project/${project.id}/`);

function isDark(hex: string): boolean {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 110;
}

/**
 * CSS variables for a coloured area. `--deep` is whichever of the two colours
 * is dark enough to be read on a pale tint of the field.
 */
export function colours({ field, ink }: { field: string; ink: string }) {
  return `--field:${field};--ink:${ink};--deep:${isDark(field) ? field : ink}`;
}
