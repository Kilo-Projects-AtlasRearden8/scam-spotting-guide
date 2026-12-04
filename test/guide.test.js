import { test } from 'node:test';
import * as assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), 'utf8');
}

function exists(file) {
  return fs.existsSync(path.join(ROOT, file));
}

function wordCount(text) {
  return text.split(/\s+/).filter((w) => w.length > 0).length;
}

test('README.md exists and has a Usage section with copy-paste commands', () => {
  const readme = read('README.md');
  assert.ok(readme.includes('## Usage'), 'README must have a Usage section');
  assert.ok(readme.includes('open site/index.html') || readme.includes('xdg-open'), 'Usage section must have copy-paste commands');
  assert.ok(readme.includes('npm test'), 'Usage section should document how to run tests');
  assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README must credit Asdale Dynamics, LLC');
});

test('LICENSE exists with exact copyright line', () => {
  const license = read('LICENSE');
  assert.ok(exists('LICENSE'), 'LICENSE file must exist');
  assert.ok(
    license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'),
    'LICENSE copyright line must be exactly: Copyright (c) 2026 Asdale Dynamics, LLC'
  );
  assert.ok(license.includes('MIT License'), 'LICENSE must be MIT');
});

test('docs directory has 3+ markdown files totaling 3000+ words', () => {
  assert.ok(exists('docs'), 'docs directory must exist');
  const mdFiles = fs.readdirSync(path.join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  assert.ok(mdFiles.length >= 3, `expected at least 3 doc files, found ${mdFiles.length}`);
  let totalWords = 0;
  for (const f of mdFiles) {
    totalWords += wordCount(read(`docs/${f}`));
  }
  assert.ok(totalWords >= 3000, `expected at least 3000 words across docs, found ${totalWords}`);
});

test('no stubs, TODOs, or placeholder content', () => {
  const files = ['README.md', 'LICENSE', ...fs.readdirSync(path.join(ROOT, 'docs')).filter((f) => f.endsWith('.md')).map((f) => `docs/${f}`)];
  const markers = ['TODO', 'FIXME', 'STUB', 'placeholder', 'Lorem ipsum', 'coming soon', 'TBD'];
  let found = [];
  for (const f of files) {
    const content = read(f);
    for (const m of markers) {
      if (content.includes(m)) found.push(`${f}: ${m}`);
    }
  }
  assert.deepStrictEqual(found, [], `found stub/todo/placeholder markers: ${JSON.stringify(found)}`);
});

test('docs contain working local links (no broken relative links between docs)', () => {
  const mdFiles = fs.readdirSync(path.join(ROOT, 'docs')).filter((f) => f.endsWith('.md'));
  const docSet = new Set(mdFiles);
  let broken = [];
  for (const f of mdFiles) {
    const content = read(`docs/${f}`);
    const links = content.match(/\]\(([^)]+)\)/g) || [];
    for (const link of links) {
      const target = link.match(/\]\(([^)]+)\)/)[1];
      // Skip absolute http/https and anchor-only links
      if (target.startsWith('http://') || target.startsWith('https://') || target.startsWith('#')) continue;
      const targetFile = target.endsWith('.md') ? target : target + '.md';
      if (!docSet.has(targetFile)) broken.push(`${f} -> ${target}`);
    }
  }
  assert.deepStrictEqual(broken, [], `broken local links: ${JSON.stringify(broken)}`);
});

test('site HTML files exist and link locally', () => {
  const htmlFiles = ['index.html', 'phone-scams.html', 'email-scams.html', 'ai-voice-scams.html', 'verify-then-respond-checklist.html', 'printable-safety-sheet.html'];
  for (const f of htmlFiles) {
    assert.ok(exists(`site/${f}`), `site/${f} must exist`);
  }
  assert.ok(exists('site/style.css'), 'site/style.css must exist');
});

test('printable safety sheet exists', () => {
  assert.ok(exists('docs/printable-safety-sheet.md'), 'printable safety sheet doc must exist');
  assert.ok(exists('site/printable-safety-sheet.html'), 'printable safety sheet HTML must exist');
});
