// Renders scripts/og.html to dist/og.png, the 1200x630 image shown when the
// portfolio link is shared on LinkedIn, WhatsApp or email.
// It runs as the first step of `npm run test:e2e`, after `npm run build` and
// once Chromium is installed, so the deployed site always carries the image.
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const source = fileURLToPath(new URL('./og.html', import.meta.url));
const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const output = fileURLToPath(new URL('../dist/og.png', import.meta.url));

if (!existsSync(dist)) {
  console.error('dist/ not found. Run "npm run build" before rendering the link-preview image.');
  process.exit(1);
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(source).href);
  await page.evaluate(() => document.fonts.ready);
  const fontsLoaded = await page.evaluate(() => document.fonts.check('92px Fraunces') && document.fonts.check('20px Geist'));
  if (!fontsLoaded) throw new Error('Link-preview fonts did not load from node_modules/@fontsource-variable.');
  await page.screenshot({ path: output, type: 'png' });
  console.log('Rendered dist/og.png');
} finally {
  await browser.close();
}
