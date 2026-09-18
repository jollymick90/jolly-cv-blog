import assert from 'node:assert/strict';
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
  assert.ok(address && typeof address !== 'string');
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await viteServer?.close();
});

test('the printable CV template renders the A4 layout and current profile', async () => {
  const browser = await puppeteer.launch({ headless: true });

  try {
    const page = await browser.newPage();
    const response = await page.goto(`${baseUrl}/en/cv/print`, { waitUntil: 'networkidle0' });
    assert.equal(response?.status(), 200);

    const screenResult = await page.evaluate(() => ({
      title: document.title,
      text: document.body.innerText,
      pageWidth: getComputedStyle(document.querySelector('.resume-page')).width
    }));

    assert.equal(screenResult.title, 'cv_michele_scarpa-2026');
    assert.match(screenResult.text, /Frontend Developer/);
    assert.match(screenResult.text, /CAEmate — Bolzano, Italy/);
    assert.match(screenResult.text, /Develop and maintain frontend features/);
    assert.match(screenResult.text, /DonQ/);
    assert.match(screenResult.text, /Jan 2026 – Apr 2026/);
    assert.ok(screenResult.text.indexOf('DonQ') < screenResult.text.indexOf('Almaviva Digitaltec'));
    assert.match(screenResult.text, /Svelte/);
    assert.match(screenResult.text, /monitoring/i);
    assert.match(screenResult.text, /michele-scarpa\.vercel\.app/);
    assert.match(screenResult.text, /Claude Code/);
    assert.match(screenResult.text, /Codex/);
    assert.match(screenResult.text, /GitHub Copilot/);
    assert.match(screenResult.text, /Cursor/);
    assert.doesNotMatch(screenResult.text, /n8n/);
    assert.match(screenResult.pageWidth, /px/);

    await page.emulateMediaType('print');
    const printResult = await page.evaluate(() => ({
      width: getComputedStyle(document.querySelector('.resume-page')).width,
      shellPadding: getComputedStyle(document.querySelector('.cv-shell')).padding,
      sideTitleBorderTop: getComputedStyle(document.querySelector('.side-title')).borderTopWidth,
      sideTitleBorderBottom: getComputedStyle(document.querySelector('.side-title')).borderBottomWidth,
      sectionTitleBorderTop: getComputedStyle(document.querySelector('.section-title')).borderTopWidth,
      documentHeight: document.body.scrollHeight
    }));
    assert.match(printResult.width, /793/);
    assert.equal(printResult.shellPadding, '0px');
    assert.equal(printResult.sideTitleBorderTop, '0px');
    assert.notEqual(printResult.sideTitleBorderBottom, '0px');
    assert.equal(printResult.sectionTitleBorderTop, '0px');
    assert.ok(printResult.documentHeight <= 1123, `print layout exceeds one A4 page: ${printResult.documentHeight}px`);
  } finally {
    await browser.close();
  }
});
