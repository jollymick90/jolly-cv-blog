import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const readJson = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));

test('the English profile uses a neutral institutional headline', () => {
  const english = readJson('../src/content/profile/en.json');

  assert.equal(english.role, 'Senior Software Engineer');
});

test('the shared profile defines structured experience metadata', () => {
  const common = readJson('../src/content/profile/common.json');
  const experience = common.experiences?.find(({ id }) => id === 'caemate-2026');
  const ids = common.experiences.map(({ id }) => id);
  const currentExperiences = common.experiences.filter(({ current }) => current);

  assert.ok(experience, 'missing caemate-2026 in common experiences');
  assert.equal(new Set(ids).size, ids.length, 'experience IDs must be unique');
  assert.equal(currentExperiences.length, 1, 'exactly one experience must be current');
  for (const item of common.experiences) {
    assert.match(item.startDate, /^\d{4}-\d{2}-\d{2}$/);
    if (item.current) assert.equal(item.endDate, null);
    else assert.match(item.endDate, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(experience.startDate, '2026-06-01');
  assert.equal(experience.endDate, null);
  assert.equal(experience.current, true);
  assert.equal(experience.period, 'June 2026 – Present');
  assert.equal(experience.role, 'Frontend Developer');
  assert.equal(experience.company, 'CAEmate — Bolzano, Italy');
  assert.deepEqual(experience.tags, [
    'Svelte',
    'JavaScript',
    'TypeScript',
    'REST APIs',
    'HTML/CSS',
    'Git'
  ]);

  const donq = common.experiences.find(({ id }) => id === 'donq-2026');
  assert.ok(donq, 'missing donq-2026 experience');
  assert.equal(donq.period, 'Jan 2026 – Apr 2026');
  assert.equal(donq.company, 'DonQ — AI/SaaS startup');
  assert.deepEqual(donq.tags, ['Cursor', 'Claude Code', 'Codex', 'TypeScript']);
});

test('the English current experience retains localized bullets', () => {
  const english = readJson('../src/content/profile/en.json');
  const experience = english.experiences.find(({ id }) => id === 'caemate-2026');

  assert.ok(experience, 'missing localized caemate-2026 experience');
  assert.equal(experience.description, 'Develop and maintain frontend features for web applications using Svelte and JavaScript/TypeScript.');
  assert.deepEqual(experience.bullets, [
    'Build user interfaces that integrate with REST APIs and existing backend services.',
    'Work on data-heavy interfaces, forms, permissions, file management, and engineering workflows.',
    'Test and review frontend changes to ensure consistent behavior and avoid regressions.'
  ]);
});

test('the public profile names the current employer and blog link', () => {
  const publicProfile = [
    readFileSync(new URL('../src/content/profile/common.json', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/content/profile/en.json', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/content/profile/it.json', import.meta.url), 'utf8')
  ].join('\n');

  assert.match(publicProfile, /CAEmate/);
  assert.match(publicProfile, /michele-scarpa\.vercel\.app/);
});

test('the PDF endpoint packages a serverless Chromium launcher for Vercel', () => {
  const packageJson = readJson('../package.json');
  const endpoint = readFileSync(new URL('../src/routes/printpdf/+server.ts', import.meta.url), 'utf8');

  assert.ok(packageJson.dependencies['@sparticuz/chromium']);
  assert.ok(packageJson.dependencies['puppeteer-core']);
  assert.match(endpoint, /process\.env\.VERCEL/);
  assert.match(endpoint, /chromium\.executablePath/);
  assert.match(endpoint, /puppeteerCore\.launch/);
});
