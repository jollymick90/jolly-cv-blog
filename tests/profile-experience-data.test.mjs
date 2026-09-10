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
  const experience = common.experiences?.find(({ id }) => id === 'structural-tech-2026');
  const ids = common.experiences.map(({ id }) => id);
  const currentExperiences = common.experiences.filter(({ current }) => current);

  assert.ok(experience, 'missing structural-tech-2026 in common experiences');
  assert.equal(new Set(ids).size, ids.length, 'experience IDs must be unique');
  assert.equal(currentExperiences.length, 1, 'exactly one experience must be current');
  for (const item of common.experiences) {
    assert.match(item.startDate, /^\d{4}-\d{2}-\d{2}$/);
    if (item.current) assert.equal(item.endDate, null);
    else assert.match(item.endDate, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(experience.startDate, '2026-01-01');
  assert.equal(experience.endDate, null);
  assert.equal(experience.current, true);
  assert.equal(experience.period, '2026 – Present');
  assert.equal(experience.role, 'Senior Full-Stack Engineer');
  assert.equal(experience.company, 'Structural Tech & Monitoring Platforms (NDA)');
  assert.deepEqual(experience.tags, [
    'Svelte/SvelteKit',
    'TypeScript',
    'REST APIs & OpenAPI',
    'AWS S3',
    'Keycloak',
    'MariaDB',
    'RabbitMQ',
    'k6 & Performance',
    'Terraform'
  ]);
});

test('the English current experience retains localized bullets', () => {
  const english = readJson('../src/content/profile/en.json');
  const experience = english.experiences.find(({ id }) => id === 'structural-tech-2026');

  assert.ok(experience, 'missing localized structural-tech-2026 experience');
  assert.ok(experience.description.includes('international'));
  assert.ok(experience.bullets.length >= 3);
  assert.ok(experience.bullets.some((bullet) => bullet.includes('civil and structural engineers')));
});

test('commercial NDA names do not appear in public profile content', () => {
  const publicProfile = [
    readFileSync(new URL('../src/content/profile/common.json', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/content/profile/en.json', import.meta.url), 'utf8'),
    readFileSync(new URL('../src/content/profile/it.json', import.meta.url), 'utf8')
  ].join('\n');

  assert.doesNotMatch(publicProfile, /caemate|donq|digital twin|\bshm\b/i);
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
