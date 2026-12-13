import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const excludedDirectories = new Set(['node_modules', 'public', 'scripts', 'tests']);

export function markdownFiles(directory = root) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.') || excludedDirectories.has(entry.name) || entry.name === 'README.md') return [];
    const target = path.join(directory, entry.name);
    assert.ok(!entry.isSymbolicLink(), `Unexpected content symlink: ${target}`);
    return entry.isDirectory() ? markdownFiles(target) : entry.name.endsWith('.md') ? [target] : [];
  });
}

export function resolveLocalLink(from, href, contentRoot = root) {
  if (/^(?:https?:|mailto:|tel:|data:|#)/i.test(href)) return null;
  const clean = decodeURIComponent(href.split(/[?#]/)[0]);
  if (!clean) return null;
  const target = clean.startsWith('/') ? path.resolve(contentRoot, '.' + clean) : path.resolve(path.dirname(from), clean);
  assert.ok(target === contentRoot || target.startsWith(contentRoot + path.sep), `Link escapes site: ${href}`);
  const candidates = /\.[a-z0-9]+$/i.test(target) ? [target] : [target + '.md', path.join(target, 'index.md'), target];
  const existing = candidates.find(file => fs.existsSync(file) && fs.statSync(file).isFile());
  assert.ok(existing, `Missing local target from ${path.relative(contentRoot, from)}: ${href}`);
  return existing;
}

export function checkDocs() {
  const navigation = JSON.parse(fs.readFileSync(path.join(root, '.vitepress/config/navigation.json'), 'utf8'));
  const versions = JSON.parse(fs.readFileSync(path.join(root, '.vitepress/config/versions.json'), 'utf8'));
  assert.equal(versions.current, 'development');
  assert.equal(versions.published, false);
  assert.match(versions.reviewedAt, /^\d{4}-\d{2}-\d{2}$/);
  for (const component of ['panel', 'agent', 'plugins', 'eggs']) assert.match(versions.sources[component].commit, /^[a-f0-9]{7,40}$/);
  for (const obsolete of ['site', 'en', 'pl']) assert.ok(!fs.existsSync(path.join(root, obsolete)), `Obsolete documentation folder: ${obsolete}`);
  const routes = new Set();
  for (const page of navigation.pages) {
    assert.ok(!routes.has(page.path), `Duplicate navigation route: ${page.path}`);
    routes.add(page.path);
    assert.equal(typeof page.title, 'string', 'Missing navigation title');
    assert.ok(Object.hasOwn(navigation.sections, page.section), `Unknown navigation section: ${page.section}`);
    const file = resolveLocalLink(path.join(root, 'index.md'), `/${page.path}.md`);
    const text = fs.readFileSync(file, 'utf8');
    assert.match(text, /^---\ntitle: /);
    assert.match(text, /\nlang: en\n/);
    assert.match(text, /\nversion: development\n/);
    assert.ok(text.replace(/^---[\s\S]*?---/, '').trim().length > 150, `Empty guide: ${file}`);
  }
  let linkCount = 0;
  const files = markdownFiles();
  // Repository instructions and provenance are checked without publishing them.
  const checkedFiles = [...files, path.join(root, 'README.md'), path.join(root, 'scripts/migration/README.md')];
  for (const file of checkedFiles) {
    const text = new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(file));
    assert.ok(!text.includes('\ufffd') && !text.startsWith('\ufeff'), `Invalid text encoding: ${file}`);
    const prose = text.replace(/^\s*```[^\n]*\n[\s\S]*?^\s*```\s*$/gm, '').replace(/`[^`\n]*`/g, '');
    for (const match of prose.matchAll(/\[[^\]\n]+\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
      resolveLocalLink(file, match[1]);
      linkCount++;
    }
  }
  const receipts = JSON.parse(fs.readFileSync(path.join(root, 'scripts/migration/panel-guides.json'), 'utf8'));
  for (const record of receipts.files) {
    resolveLocalLink(path.join(root, 'index.md'), `/${record.destination}`);
    assert.match(record.sourceSha256, /^[a-f0-9]{64}$/);
  }
  return { pages: files.length, englishGuides: navigation.pages.length, links: linkCount, migrated: receipts.files.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { console.log('PASS:', JSON.stringify(checkDocs())); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
