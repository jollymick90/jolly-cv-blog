import chromium from '@sparticuz/chromium';
import puppeteer from 'puppeteer';
import puppeteerCore from 'puppeteer-core';
import type { RequestHandler } from './$types';

type PrintLanguage = 'en' | 'it';
type PrintMode = 'short' | 'full';

function getPrintOptions(url: URL) {
  const lang: PrintLanguage = url.searchParams.get('lang') === 'it' ? 'it' : 'en';
  const mode: PrintMode = url.searchParams.get('mode') === 'full' ? 'full' : 'short';
  const baseUrl = process.env.PUBLIC_BASE_URL ?? url.origin;
  const pathname = `/${lang}/print${mode === 'full' ? '/full' : ''}`;

  return {
    filename: `cv-${lang}-${mode}-michele-scarpa.pdf`,
    printUrl: new URL(pathname, baseUrl).toString()
  };
}

async function launchBrowser() {
  if (process.env.VERCEL) {
    return puppeteerCore.launch({
      args: chromium.args,
      executablePath: await chromium.executablePath(),
      headless: true
    });
  }

  return puppeteer.launch({ args: ['--no-sandbox'], headless: true });
}

export const GET: RequestHandler = async ({ url }) => {
  const { filename, printUrl } = getPrintOptions(url);
  const browser = await launchBrowser();

  try {
    const page = await browser.newPage();
    const response = await page.goto(printUrl, { waitUntil: 'networkidle0' });

    if (!response?.ok()) {
      return new Response(`Unable to render ${printUrl}`, { status: 502 });
    }

    await page.emulateMediaType('print');
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true
    });

    return new Response(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${filename}"`,
        'Cache-Control': 'no-store'
      }
    });
  } finally {
    await browser.close();
  }
};
