import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const sourcePath = resolve(root, 'src/lib/utils/download-pdf.ts');
const source = readFileSync(sourcePath, 'utf8');

test('main CV downloads use the official language-specific PDFs', () => {
  assert.ok(existsSync(resolve(root, 'static/cv_michele_scarpa-2026-en.pdf')));
  assert.ok(existsSync(resolve(root, 'static/cv_michele_scarpa-2026-it.pdf')));
  assert.match(source, /cv_michele_scarpa-2026-en\.pdf/);
  assert.match(source, /cv_michele_scarpa-2026-it\.pdf/);
  assert.match(source, /downloadResumeLang\(lang/);
});
