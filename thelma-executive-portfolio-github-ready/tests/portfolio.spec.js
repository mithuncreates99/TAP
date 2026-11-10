import { test, expect } from '@playwright/test';

const SECTIONS = [
  ['Experience', '#experience'],
  ['Capabilities', '#capabilities'],
  ['Education', '#education'],
  ['Beyond work', '#beyond'],
  ['Contact', '#contact'],
];

test('the first screen tells a recruiter who Thelma is and how to reach her', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  await expect(page).toHaveTitle(/Thelma Agnes Peter \| Business & Research Analyst/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('clear decisions');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();

  // Everything a recruiter needs is above the fold on a laptop screen.
  for (const locator of [
    page.getByTestId('hero-cv'),
    page.getByRole('link', { name: 'Email Thelma' }),
    page.getByRole('complementary', { name: 'Profile at a glance' }),
  ]) {
    await expect(locator).toBeVisible();
    const box = await locator.boundingBox();
    expect(box.y + box.height).toBeLessThanOrEqual(900);
  }

  const glance = page.getByRole('complementary', { name: 'Profile at a glance' });
  await expect(glance).toContainText('3 years');
  await expect(glance).toContainText('Excel, SQL, Python, Power BI, Tableau, ServiceNow');

  await expect(page.getByRole('link', { name: 'Email Thelma' })).toHaveAttribute(
    'href',
    'mailto:thelmaagnespeter@gmail.com',
  );
  await expect(page.getByRole('link', { name: 'LinkedIn' }).first()).toHaveAttribute(
    'href',
    'https://linkedin.com/in/thelma-agnes',
  );

  expect(pageErrors).toEqual([]);
});

test('experience is listed most recent first, with the results from the CV', async ({ page }) => {
  await page.goto('/');

  const entries = page.getByTestId('experience-entry');
  await expect(entries).toHaveCount(3);
  await expect(entries.nth(0).getByRole('heading', { level: 3 })).toHaveText('Bible Tours');
  await expect(entries.nth(1).getByRole('heading', { level: 3 })).toHaveText('KLA');
  await expect(entries.nth(2).getByRole('heading', { level: 3 })).toHaveText('Stellantis');

  await expect(entries.nth(0)).toContainText('Mar 2025 – Present');
  await expect(entries.nth(0)).toContainText('15+ vendor, hotel and transport partners');
  await expect(entries.nth(1)).toContainText('ServiceNow and Resolve automation workflows');
  await expect(entries.nth(2)).toContainText('15% across 500+ IT assets');
  await expect(entries.nth(2)).toContainText('improving team efficiency by 30%');
  await expect(entries.nth(2)).toContainText('Market Research Analyst');
});

test('capabilities, education and beyond-work sections carry the CV detail', async ({ page }) => {
  await page.goto('/');

  const capabilities = page.locator('#capabilities');
  await expect(capabilities.getByRole('heading', { name: 'Requirements & process analysis' })).toBeVisible();
  await expect(capabilities.getByRole('heading', { name: 'Data analysis & reporting' })).toBeVisible();
  await expect(capabilities.getByRole('heading', { name: 'Operations & stakeholder management' })).toBeVisible();
  for (const tool of ['Advanced Excel', 'SQL', 'Python', 'Power BI', 'Tableau', 'ServiceNow']) {
    await expect(capabilities.getByText(tool, { exact: true }).first()).toBeVisible();
  }

  const education = page.locator('#education');
  await expect(education.getByText('B.Tech in Computer Science & Business Systems')).toBeVisible();
  await expect(education.getByText('8.91', { exact: true })).toBeVisible();
  await expect(education.getByText('AI-Powered Business Analyst Professional')).toBeVisible();

  const beyond = page.locator('#beyond');
  await expect(beyond.getByText('Best International Press Photojournalist')).toBeVisible();
  await expect(beyond.getByText('SSN University MUN')).toBeVisible();
  await expect(beyond.getByText('Vice President, Camogenics')).toBeVisible();

  await expect(page.locator('#contact').getByRole('link', { name: 'thelmaagnespeter@gmail.com' })).toBeVisible();
});

test('CV is available as a downloadable PDF', async ({ page, request }) => {
  await page.goto('/');
  const cvResponse = await request.get('/Thelma_Agnes_Peter_CV_ATS.pdf');
  expect(cvResponse.status()).toBe(200);
  expect(cvResponse.headers()['content-type']).toContain('application/pdf');

  const downloadPromise = page.waitForEvent('download');
  await page.getByTestId('hero-cv').click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe('Thelma_Agnes_Peter_CV_ATS.pdf');
});

test('the page ships a share preview, favicon and structured data', async ({ page, request }) => {
  await page.goto('/');

  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /Thelma Agnes Peter/);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', /mithuncreates99\.github\.io\/TAP\/$/);

  const ogImage = await request.get('/og.png');
  expect(ogImage.status()).toBe(200);
  expect(ogImage.headers()['content-type']).toContain('image/png');

  const favicon = await request.get('/favicon.svg');
  expect(favicon.status()).toBe(200);

  const structured = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
  expect(structured['@type']).toBe('Person');
  expect(structured.name).toBe('Thelma Agnes Peter');
});

test('desktop navigation scrolls each section clear of the sticky header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Primary navigation' });

  for (const [label, selector] of SECTIONS) {
    await nav.getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`${selector}$`));
    const offset = await page.evaluate((target) => {
      const section = document.querySelector(target);
      const heading = section.querySelector('h2');
      return {
        headerBottom: document.querySelector('header').getBoundingClientRect().bottom,
        headingTop: heading.getBoundingClientRect().top,
        viewport: window.innerHeight,
      };
    }, selector);
    expect(offset.headingTop, `${label} heading hidden under header`).toBeGreaterThanOrEqual(offset.headerBottom);
    expect(offset.headingTop, `${label} heading not scrolled into view`).toBeLessThan(offset.viewport);
  }
});

test('the phone menu opens, navigates and closes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  // The sticky header stays compact on a phone.
  const headerHeight = await page.evaluate(() => document.querySelector('header').getBoundingClientRect().height);
  expect(headerHeight).toBeLessThanOrEqual(72);
  await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeHidden();
  await expect(page.getByTestId('header-cv')).toBeVisible();

  for (const [label, selector] of SECTIONS) {
    await page.getByRole('button', { name: 'Open menu' }).click();
    const menu = page.getByRole('navigation', { name: 'Mobile navigation' });
    await expect(menu).toBeVisible();
    await menu.getByRole('link', { name: label, exact: true }).click();
    await expect(menu).toBeHidden();
    await expect(page).toHaveURL(new RegExp(`${selector}$`));
    const offset = await page.evaluate((target) => ({
      headerBottom: document.querySelector('header').getBoundingClientRect().bottom,
      headingTop: document.querySelector(target).querySelector('h2').getBoundingClientRect().top,
    }), selector);
    expect(offset.headingTop, `${label} heading hidden under header`).toBeGreaterThanOrEqual(offset.headerBottom);
  }

  await page.getByRole('button', { name: 'Open menu' }).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeHidden();
});

test('the theme toggle switches between light and dark and remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');

  const background = () => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(await background()).toBe('rgb(245, 242, 234)');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  expect(await background()).toBe('rgb(13, 19, 17)');

  await page.reload();
  expect(await background()).toBe('rgb(13, 19, 17)');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});

test('common phone, tablet and desktop widths have no horizontal overflow', async ({ page }) => {
  const widths = [320, 360, 375, 390, 414, 430, 640, 768, 820, 1024, 1280, 1440, 1920];
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await page.evaluate(() => {
      const header = document.querySelector('header').getBoundingClientRect();
      const hero = document.querySelector('h1').getBoundingClientRect();
      const desktopNav = document.querySelector('nav[aria-label="Primary navigation"]');
      const overflowing = [...document.querySelectorAll('main *, header *, footer *')]
        .filter((element) => {
          const box = element.getBoundingClientRect();
          return box.width > 0 && (box.right > window.innerWidth + 1 || box.left < -1);
        })
        .map((element) => `${element.tagName.toLowerCase()}.${String(element.className).slice(0, 60)}`)
        .slice(0, 5);
      return {
        width: document.documentElement.scrollWidth,
        headerRight: header.right,
        heroLeft: hero.left,
        heroRight: hero.right,
        desktopNavVisible: getComputedStyle(desktopNav).display !== 'none',
        overflowing,
      };
    });
    expect(layout.width, `horizontal overflow at ${width}px`).toBeLessThanOrEqual(width);
    expect(layout.overflowing, `elements outside the viewport at ${width}px`).toEqual([]);
    expect(layout.headerRight).toBeLessThanOrEqual(width);
    expect(layout.heroLeft).toBeGreaterThanOrEqual(0);
    expect(layout.heroRight).toBeLessThanOrEqual(width);
    expect(layout.desktopNavVisible).toBe(width >= 1024);
  }
});
