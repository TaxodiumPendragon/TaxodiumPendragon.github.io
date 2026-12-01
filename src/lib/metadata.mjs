export const contentTypes = ['course-note', 'paper', 'project', 'essay', 'page'];
export const statuses = { reading: '阅读中', noted: '已整理', revisiting: '重读中', active: '进行中', maintained: '持续维护', completed: '已完成', archived: '已归档' };
export const topicHref = (tag) => `/topics/${encodeURIComponent(tag.toLowerCase().trim())}/`;
export const contentHref = (id) => id ? `/${id.replace(/^\/+|\/+$/g, '')}/` : '/';
export function inferType(id, data) {
  if (data.type) return data.type;
  if (data.course) return 'course-note';
  if (id.startsWith('papers/') && data.venue) return 'paper';
  if (id.startsWith('projects/') && id !== 'projects') return 'project';
  if (id.startsWith('essays/') && id !== 'essays') return 'essay';
  return 'page';
}
export function normalizeRelated(value) {
  return value.replace(/^\/+|\/+$/g, '').replace(/\.mdx?$/, '').replace(/\/index$/, '');
}
export function validDate(value) {
  const text = value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && !Number.isNaN(Date.parse(text)) && new Date(text).toISOString().startsWith(text);
}
export function validateMetadata(entries) {
  const ids = new Map(entries.map((entry) => [entry.id, entry]));
  const errors = [];
  for (const { id, data } of entries) {
    if (data.type && !contentTypes.includes(data.type)) errors.push(`${id}: unknown type ${data.type}`);
    if (data.status && !Object.hasOwn(statuses, data.status)) errors.push(`${id}: unknown status ${data.status}`);
    for (const key of ['date', 'updated']) if (data[key] != null && !validDate(data[key])) errors.push(`${id}: invalid ${key}`);
    if (data.tags && (!Array.isArray(data.tags) || data.tags.some((tag) => typeof tag !== 'string' || !tag.trim()))) errors.push(`${id}: tags must contain non-empty strings`);
    if (data.related && (!Array.isArray(data.related) || data.related.some((item) => typeof item !== 'string'))) { errors.push(`${id}: related must be a list of content IDs`); continue; }
    if (data.type === 'paper' && (!data.venue || !data.year || !data.authors)) errors.push(`${id}: paper requires venue, year and authors`);
    if (data.type === 'course-note' && !data.course) errors.push(`${id}: course-note requires course`);
    if (data.type === 'project' && !data.description) errors.push(`${id}: project requires description`);
    for (const related of data.related || []) {
      const target = normalizeRelated(related);
      if (target === id || !ids.has(target) || (!data.draft && ids.get(target).data.draft)) errors.push(`${id}: invalid related target ${related}`);
    }
  }
  return errors;
}
