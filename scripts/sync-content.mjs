import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { parse } from 'yaml';
import { validateMetadata } from '../src/lib/metadata.mjs';

const repository = path.resolve(import.meta.dirname, '..');
const source = path.join(repository, 'notes');
const target = path.join(repository, 'src', 'content', 'docs');

assert.equal(path.dirname(source), repository, 'Notes source must stay at the repository root.');
assert.equal(path.dirname(path.dirname(target)), path.join(repository, 'src'), 'Generated target escaped src/content.');
assert(fs.existsSync(source), 'Missing notes/ directory.');

const markdown = fs.readdirSync(source, { recursive: true })
  .filter((file) => /\.mdx?$/i.test(file));
assert(markdown.length > 0, 'No Markdown files found under notes/.');

const entries = [];
for (const file of markdown) {
  const text = fs.readFileSync(path.join(source, file), 'utf8');
  assert(/^---\r?\n[\s\S]*?\r?\n---/.test(text), `Missing frontmatter: notes/${file}`);
  assert(/^title:\s*.+$/m.test(text), `Missing title: notes/${file}`);
  const data = parse(text.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
  const id = file.replaceAll('\\', '/').replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
  entries.push({ id, data });
}
const errors = validateMetadata(entries);
assert.equal(errors.length, 0, errors.join('\n'));

// Use version history, never filesystem timestamps, for honest recent updates.
const history = {};
let stamp = '';
try {
  const log = execFileSync('git', ['-c', 'core.quotepath=false', 'log', '--format=DATE:%cs', '--name-only', '--', 'notes'], { cwd: repository, encoding: 'utf8' });
  for (const line of log.split(/\r?\n/)) {
    if (line.startsWith('DATE:')) { stamp = line.slice(5); continue; }
    if (!/^notes\/.*\.mdx?$/.test(line) || !stamp) continue;
    const id = line.slice(6).replace(/\.mdx?$/, '').replace(/(^|\/)index$/, '');
    if (!history[id]) history[id] = { date: stamp, updated: stamp };
    history[id].date = stamp;
  }
} catch { console.warn('Git history unavailable; only explicit content dates will be shown.'); }
fs.mkdirSync(path.join(repository, 'src/generated'), { recursive: true });
fs.writeFileSync(path.join(repository, 'src/generated/content-history.json'), JSON.stringify(history, null, 2));

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(path.dirname(target), { recursive: true });
fs.cpSync(source, target, { recursive: true });

console.log(`Synced ${markdown.length} Markdown files from notes/ to src/content/docs/.`);
