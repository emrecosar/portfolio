// Checks on the content file and the built output. No browser page needed.
import { existsSync, readFileSync } from 'node:fs';
import { test, expect } from '@playwright/test';

const data = JSON.parse(readFileSync('public/resumeData.json', 'utf8'));
const html = readFileSync('dist/index.html', 'utf8');

test('no placeholder text is left in the content', () => {
  expect(JSON.stringify(data)).not.toMatch(/\[(DRAFT|SAMPLE)|TODO|lorem ipsum/i);
});

test('every daily artwork is complete and its image exists', () => {
  expect(data.dailyArt.length).toBeGreaterThan(0);
  for (const art of data.dailyArt) {
    for (const field of ['title', 'artist', 'details', 'image', 'url']) {
      expect(art[field], `${art.title}: ${field}`).toBeTruthy();
    }
    expect(existsSync(`public${art.image}`), art.image).toBe(true);
    expect(art.url).toMatch(/^https:\/\//);
  }
});

test('every book being read is complete and its cover exists', () => {
  const books = data.favourites.flatMap((item) => item.currentlyReading ?? []);
  for (const book of books) {
    expect(book.title).toBeTruthy();
    expect(book.author, book.title).toBeTruthy();
    if (book.image) expect(existsSync(`public${book.image}`), book.image).toBe(true);
  }
});

test('the page is prerendered', () => {
  for (const text of [data.main.name, data.main.occupation, data.stayedWithMe[0].title, data.favourites[0].title]) {
    expect(html).toContain(`>${text}<`);
  }
});

test('every local stylesheet has a content fingerprint', () => {
  const links = [...html.matchAll(/href="(\/css\/[^"]+)"/g)].map((m) => m[1]);
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) expect(link).toMatch(/\.css\?v=[0-9a-f]{10}$/);
});

test('the stylesheets have balanced braces', () => {
  for (const file of ['default', 'layout', 'media-queries', 'fonts']) {
    const css = readFileSync(`public/css/${file}.css`, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
    expect(css.split('{').length, `${file}.css`).toBe(css.split('}').length);
  }
});

test('custom domain and analytics are kept', () => {
  expect(readFileSync('dist/CNAME', 'utf8').trim()).toBe('emrecosar.com');
  expect(html).toContain('G-0N5C0TE0HR');
});
