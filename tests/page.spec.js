// Browser checks, run at desktop and mobile sizes.
import { readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const data = JSON.parse(readFileSync('public/resumeData.json', 'utf8'));
let problems;

test.beforeEach(async ({ page, baseURL }) => {
  // Stay off the network: no analytics hits from tests, no failures caused by Spotify.
  await page.route(
    (url) => url.origin !== baseURL,
    (route) => route.fulfill({ status: 200, contentType: 'text/html', body: '' })
  );
  problems = [];
  page.on('pageerror', (error) => problems.push(error.message));
  page.on('console', (message) => message.type() === 'error' && problems.push(message.text()));
  page.on('response', (response) => response.status() >= 400 && problems.push(`${response.status()} ${response.url()}`));
});

test('loads all sections without errors', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1, name: data.main.name })).toBeVisible();
  await expect(page.locator('header').getByText(data.main.pronunciation)).toBeVisible();
  await expect(page.getByRole('heading', { name: data.stayedWithMe[0].title })).toBeVisible();
  for (const { title } of data.favourites) {
    await expect(page.locator('#favourites').getByRole('heading', { name: title })).toBeVisible();
  }
  for (const { title } of data.favourites.flatMap((item) => item.currentlyReading ?? [])) {
    await expect(page.locator('#favourites .reading').getByText(title)).toBeVisible();
  }
  const art = page.locator('#daily-art img');
  await art.scrollIntoViewIfNeeded();
  await expect.poll(() => art.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  expect(problems).toEqual([]);
});

test('the stylesheets are applied', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#stayed-with-me')).toHaveCSS('background-color', 'rgb(243, 240, 234)');
  await expect(page.locator('.favourites li').first()).toHaveCSS('display', 'grid');
});

test('nothing is wider than the screen', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#daily-art')).toBeVisible();
  const { content, screen } = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    screen: document.documentElement.clientWidth,
  }));
  expect(content).toBeLessThanOrEqual(screen);
});

test('the arrow scrolls to the next section', async ({ page }) => {
  await page.goto('/');
  await page.locator('#about .descend').click();
  await expect
    .poll(() => page.locator('#stayed-with-me').evaluate((el) => Math.abs(Math.round(el.getBoundingClientRect().top))))
    .toBeLessThanOrEqual(2);
});

test('the artwork changes every day and loops', async ({ page }) => {
  const count = data.dailyArt.length;
  const titleOn = async (dayOffset) => {
    await page.clock.setFixedTime(new Date(2026, 0, 1 + dayOffset, 12));
    await page.goto('/');
    return page.locator('#daily-art h3').textContent();
  };
  const today = await titleOn(0);
  const position = data.dailyArt.findIndex((art) => art.title === today);
  expect(position).toBeGreaterThanOrEqual(0);
  expect(await titleOn(1)).toBe(data.dailyArt[(position + 1) % count].title);
  expect(await titleOn(count)).toBe(today);
});
