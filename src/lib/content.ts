import { getCollection } from 'astro:content';
import { courses, researchAreas } from '../data/garden';
import history from '../generated/content-history.json';
import { contentHref, inferType, normalizeRelated } from './metadata.mjs';

export async function getContentIndex() {
  const entries = await getCollection('docs', ({ data }) => !data.draft);
  return entries.map((entry) => {
    const course = courses.find((course) => course.id === entry.data.course);
    const data = entry.data;
    const type = inferType(entry.id, data);
    const tags = [...new Set([...data.tags, ...(course ? course.topics : [])].map((tag) => tag.toLowerCase().trim()))];
    const tracked = (history as Record<string, { date: string; updated: string }>)[entry.id];
    const date = data.date || tracked?.date;
    const updated = data.updated || [data.date, tracked?.updated].filter((value): value is string => !!value).sort().at(-1);
    const search = [entry.id, data.title, ...tags].join(' ');
    const areas = type === 'paper' ? researchAreas.filter((area) => area.pattern.test(search)).map((area) => area.id) : [];
    return { ...entry, type, tags, date, updated, areas, href: contentHref(entry.id), courseName: course?.title };
  });
}
export type ContentItem = Awaited<ReturnType<typeof getContentIndex>>[number];
export function relatedItems(current: ContentItem, entries: ContentItem[]) {
  const explicit = (current.data.related || []).map(normalizeRelated);
  return entries.filter((item) => item.id !== current.id && item.type !== 'page')
    .map((item) => ({ item, score: (explicit.includes(item.id) ? 100 : 0) + item.tags.filter((tag) => current.tags.includes(tag)).length * 3 + (item.data.course && item.data.course === current.data.course ? 2 : 0) }))
    .filter(({ score }) => score > 0).sort((a, b) => b.score - a.score || a.item.id.localeCompare(b.item.id))
    .slice(0, 3).map(({ item }) => item);
}
export const byRecent = (a: ContentItem, b: ContentItem) => (b.updated || '').localeCompare(a.updated || '') || a.id.localeCompare(b.id);
