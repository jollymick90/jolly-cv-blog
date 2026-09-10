import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test, { after, before } from 'node:test';
import { createServer } from 'vite';

let baseUrl;
let viteServer;

before(async () => {
  viteServer = await createServer({
    logLevel: 'silent',
    server: { host: '127.0.0.1', port: 0 }
  });
  await viteServer.listen();

  const address = viteServer.httpServer?.address();
  assert.ok(address && typeof address !== 'string', 'Vite test server did not expose a port');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await viteServer?.close();
});

for (const project of [
  { slug: 'ai-engine', title: 'AI-Assisted Workflow Engine' },
  { slug: 'geospatial-platform', title: 'Scalable Geospatial Data Platform' }
]) {
  test(`/en/project/${project.slug} renders its project article`, async () => {
    const response = await fetch(`${baseUrl}/en/project/${project.slug}`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, new RegExp(project.title));
  });
}

test('the project catalogue uses a client-neutral GIS identity', () => {
  const common = readFileSync(new URL('../src/content/profile/common.json', import.meta.url), 'utf8');
  const english = readFileSync(new URL('../src/content/profile/en.json', import.meta.url), 'utf8');
  const italian = readFileSync(new URL('../src/content/profile/it.json', import.meta.url), 'utf8');
  const catalogue = `${common}\n${english}\n${italian}`;

  assert.match(catalogue, /geospatial-platform/);
  assert.doesNotMatch(catalogue, /gis-almaviva/i);
});
