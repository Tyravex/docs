import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { checkDocs, resolveLocalLink, root } from '../scripts/check-docs.mjs';

test('all handbook routes have English content, version metadata and resolvable local links', () => {
  const result = checkDocs();
  assert.ok(result.englishGuides >= 20);
  assert.ok(result.migrated > 20);
  assert.ok(result.links > 50);
});

test('link validation rejects missing and traversing targets while accepting local pages', t => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'tyravex-docs-test-'));
  t.after(() => {
    assert.ok(path.basename(directory).startsWith('tyravex-docs-test-') && path.dirname(directory) === path.resolve(os.tmpdir()));
    fs.rmSync(directory, { recursive: true, force: true });
  });
  const page = path.join(directory, 'index.md');
  fs.writeFileSync(page, '# Test');
  assert.equal(resolveLocalLink(page, '/index.md#test', directory), page);
  assert.equal(resolveLocalLink(page, 'https://github.com/Tyravex/panel', directory), null);
  assert.throws(() => resolveLocalLink(page, 'absent.md', directory), /Missing local target/);
  assert.throws(() => resolveLocalLink(page, '../../outside.md', directory), /escapes site/);
});

test('migrated technical references retain their recorded content and source provenance', () => {
  const receipt = JSON.parse(fs.readFileSync(path.join(root, 'scripts/migration/panel-guides.json'), 'utf8'));
  for (const record of receipt.files) {
    const bytes = fs.readFileSync(path.join(root, record.destination));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), record.destinationSha256, record.destination);
    assert.ok(bytes.toString('utf8').includes(receipt.panelCommit.slice(0, 7)), 'Missing source revision');
  }
});
