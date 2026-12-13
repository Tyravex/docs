import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { root } from './check-docs.mjs';

const dist = path.join(root, '.vitepress/dist');
const chunks = path.join(dist, 'assets/chunks');
const base = process.env.DOCS_BASE ?? '/';
const versions = JSON.parse(fs.readFileSync(path.join(root, '.vitepress/config/versions.json'), 'utf8'));
const navigation = JSON.parse(fs.readFileSync(path.join(root, '.vitepress/config/navigation.json'), 'utf8'));
const html = fs.readFileSync(path.join(dist, 'installation/setup.html'), 'utf8');
assert.ok(html.includes('lang="en"'), 'Wrong rendered language');
assert.ok(html.includes('compatibility-notice') && html.includes(versions.reviewedAt), 'Missing review/version notice');
assert.ok(!html.includes('/en/') && !html.includes('/pl/') && !html.includes('Polski'), 'Unexpected language navigation');
assert.ok(html.includes('VPNavBarSearch'), 'Missing search control');
for (const excluded of ['site', 'en', 'pl', 'scripts', 'tests', 'migration']) {
  assert.ok(!fs.existsSync(path.join(dist, excluded)), `Unexpected generated content: ${excluded}`);
}
assert.ok(!fs.existsSync(path.join(dist, 'README.html')), 'Repository instructions must not be published as a guide');
assert.ok(fs.existsSync(path.join(dist, 'index.html')), 'Missing documentation homepage');
assert.ok(fs.existsSync(path.join(dist, 'branding/tyravex-symbol.png')), 'Missing shared branding image');
for (const page of navigation.pages) {
  assert.ok(fs.existsSync(path.join(dist, page.path + '.html')), `Missing generated guide: ${page.path}`);
}
const asset = fs.readdirSync(chunks).find(name => name.startsWith('@localSearchIndexroot.'));
assert.ok(asset, 'Missing English search index');
const module = await import(pathToFileURL(path.join(chunks, asset)).href);
const index = JSON.parse(module.default);
assert.ok(index.documentCount > 20, 'Empty English search index');
const urls = Object.values(index.documentIds);
assert.ok(urls.every(url => url.startsWith(base)), 'Search index ignores the configured site base');
const routes = new Set(['', ...navigation.pages.map(page => page.path.replace(/\/index$/, ''))]);
assert.ok(urls.every(url => routes.has(url.slice(base.length).split('#')[0].replace(/\/$/, ''))), 'Search index contains an obsolete or internal route');
assert.ok(html.includes(`href="${base}installation/setup`), 'Rendered navigation ignores site base');
assert.ok(urls.some(url => url.includes('/installation/setup#')), 'Setup not searchable');
assert.ok(!urls.some(url => url.includes('/reference/panel/')), 'Technical snapshots should not displace reviewed handbook results');
console.log('PASS: root-level English guides, navigation, compatibility notices and handbook search index');
