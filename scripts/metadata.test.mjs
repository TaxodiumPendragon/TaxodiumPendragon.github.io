import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateMetadata, inferType, topicHref, normalizeRelated } from '../src/lib/metadata.mjs';
test('legacy notes retain inferred types without rewriting frontmatter', () => {
  assert.equal(inferType('papers/example', { venue: 'ISCA' }), 'paper');
  assert.equal(inferType('courses/x/one', { course: 'x' }), 'course-note');
  assert.equal(inferType('courses/x', {}), 'page');
  assert.equal(inferType('essays/one', {}), 'essay');
});
test('published content cannot recommend a draft, missing page, or itself', () => {
  const entries = [{ id: 'papers/a', data: { related: ['papers/b', 'papers/a', 'papers/missing'] } }, { id: 'papers/b', data: { draft: true } }];
  assert.equal(validateMetadata(entries).length, 3);
  entries[0].data.related = [];
  assert.deepEqual(validateMetadata(entries), []);
});
test('explicit paper metadata and real calendar dates are validated', () => {
  assert(validateMetadata([{ id: 'papers/a', data: { type: 'paper', date: '2026-02-30' } }]).length === 2);
  assert.deepEqual(validateMetadata([{ id: 'papers/a', data: { type: 'paper', date: '2026-02-28', venue: 'arXiv', year: 2026, authors: 'A' } }]), []);
});
test('topic and related URLs support Chinese tags and legacy suffixes', () => {
  assert.equal(topicHref(' CUDA '), '/topics/cuda/');
  assert.equal(topicHref('并行计算'), '/topics/%E5%B9%B6%E8%A1%8C%E8%AE%A1%E7%AE%97/');
  assert.equal(normalizeRelated('/courses/test/index.mdx'), 'courses/test');
});
