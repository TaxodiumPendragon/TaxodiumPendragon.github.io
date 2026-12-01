import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';

const dist = path.resolve('dist');
const docs = path.resolve('notes');
const read = (file) => fs.readFileSync(file, 'utf8');
const files = fs.readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const notes = fs.readdirSync(docs, { recursive: true }).filter((f) => /\.mdx?$/.test(f));
let published = 0;
for (const file of notes) {
  const data = parse(read(path.join(docs, file)).match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  const slug = file.replaceAll('\\', '/').replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
  const output = path.join(dist, slug === '404' ? '404.html' : `${slug}/index.html`);
  if (data.draft) {
    assert(!fs.existsSync(output), `Draft was published: ${slug}`);
    continue;
  }
  assert(fs.existsSync(output), `Missing page: ${slug}`);
  const html = read(output);
  for (const direction of ['prev', 'next']) {
    if (data[direction]?.link) assert(html.includes(`href="${data[direction].link}"`), `Missing ${direction}: ${slug}`);
  }
  if (data.course || data.venue) published++;
}
for (const file of files) {
  const html = read(path.join(dist, file));
  assert(!html.includes('katex-error'), `Invalid math in ${file}`);
  assert(!html.includes('relative_url'), `Unconverted Liquid in ${file}`);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)(?:[?#][^"]*)?"/g)) {
    if (match[1].startsWith('//')) continue;
    const target = path.join(dist, decodeURIComponent(match[1]));
    assert(fs.existsSync(target), `Broken local link in ${file}: ${match[1]}`);
  }
}
assert(published >= 147, 'Migrated course or paper notes are missing');
assert(read(path.join(dist, 'courses/compilers/02-syntax-analysis/index.html')).includes('katex'), 'Math was not rendered');
assert(read(path.join(dist, 'about/index.html')).includes('src="/avatar-transparent.png"'), 'Missing transparent author avatar');
assert(fs.existsSync(path.join(dist, 'avatar-transparent.png')), 'Missing transparent avatar asset');
assert(fs.existsSync(path.join(dist, 'interests/index.html')), 'Missing standalone interests page');
assert(fs.existsSync(path.join(dist, 'pagefind/pagefind.js')), 'Missing search index');
assert(fs.existsSync(path.join(dist, 'feed.xml')), 'Missing existing feed URL');
const home = read(path.join(dist, 'index.html'));
assert(home.includes('explore-grid') && home.includes('home-author'), 'Home portal or author profile is missing');
assert(!home.includes('ABOUT THE AUTHOR'), 'Removed author eyebrow returned');
assert.equal((home.match(/<h1\b/g) || []).length, 1, 'Home must have one semantic page title');
assert.equal((home.match(/property="og:type"/g) || []).length, 1, 'Duplicate Open Graph type');
assert(fs.existsSync(path.join(dist, 'social-card.png')), 'Missing raster sharing preview');
assert(fs.existsSync(path.join(dist, 'topics/index.html')), 'Missing automatic topic index');
assert(fs.existsSync(path.join(dist, 'topics/kernel-optimization/index.html')), 'Missing paper topic page');
assert(!read(path.join(dist, 'topics/index.html')).includes('data-pagefind-body'), 'Topic lists should not duplicate article search results');
assert(read(path.join(dist, 'papers/htam/index.html')).includes('related-notes'), 'Missing related content');
assert(read(path.join(dist, 'feed.xml')).includes('/projects/digital-garden/'), 'RSS must include projects');
console.log(`Verified ${files.length} HTML pages: ${published} notes, draft exclusion, local links, images, navigation, math, avatar and search index.`);
