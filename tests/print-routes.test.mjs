import assert from 'node:assert/strict';
import { stat } from 'node:fs/promises';
import test, { after, before } from 'node:test';
import puppeteer from 'puppeteer';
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

for (const route of ['/en/print', '/en/print/full']) {
  test(`${route} renders complete black-on-white experience data`, async () => {
    const browser = await puppeteer.launch({ headless: true });

    try {
      const page = await browser.newPage();
      const response = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle0' });
      assert.ok([200, 304].includes(response?.status() ?? 0));

      const result = await page.evaluate(() => {
        const root = document.querySelector('[data-print-root]');
        if (!(root instanceof HTMLElement)) return null;

        const visibleTextColors = [...root.querySelectorAll('*')]
          .filter((element) => element instanceof HTMLElement && element.innerText.trim())
          .map((element) => getComputedStyle(element).color);

        return {
          text: root.innerText,
          color: getComputedStyle(root).color,
          backgroundColor: getComputedStyle(root).backgroundColor,
          visibleTextColors,
          bulletCount: root.querySelectorAll('[data-experience-bullet]').length
        };
      });

      assert.ok(result, 'missing print root');
      assert.equal(result.color, 'rgb(0, 0, 0)');
      assert.equal(result.backgroundColor, 'rgb(255, 255, 255)');
      assert.ok(result.visibleTextColors.every((color) => color === 'rgb(0, 0, 0)'));
      assert.doesNotMatch(result.text, /NaN|CURRENT,|GIS LEAD,/);
      assert.match(result.text, /Frontend Developer/);
      assert.match(result.text, /CAEmate — Bolzano, Italy/);
      assert.match(result.text, /June 2026 – Present/);
      assert.match(result.text, /DonQ/);
      assert.match(result.text, /michele-scarpa\.vercel\.app/);
      assert.match(result.text, /linkedin\.com\/in\/michele-scarpa-90-arco/);
      assert.match(result.text, /AWS Certified Developer - Associate/);
      assert.match(result.text, /Technologies: Samsung Tizen OS/);
      if (route.endsWith('/full')) {
        assert.match(result.text, /Selected impact: 500\+ active installations/);
      }
      assert.ok(result.bulletCount >= 3, 'experience bullets were not rendered');
    } finally {
      await browser.close();
    }
  });
}

test('/printpdf generates the default English short PDF without mutating static files', async () => {
  const staticPdf = new URL('../static/cv-en-short-michele-scarpa.pdf', import.meta.url);
  const beforeGeneration = await stat(staticPdf);
  const response = await fetch(`${baseUrl}/printpdf`);
  const pdf = new Uint8Array(await response.arrayBuffer());
  const afterGeneration = await stat(staticPdf);

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'application/pdf');
  assert.match(response.headers.get('content-disposition') ?? '', /cv-en-short-michele-scarpa\.pdf/);
  assert.equal(new TextDecoder().decode(pdf.slice(0, 4)), '%PDF');
  assert.equal(afterGeneration.mtimeMs, beforeGeneration.mtimeMs);
  assert.equal(afterGeneration.size, beforeGeneration.size);
});
