// Copies the Goodreads "currently reading" shelf into public/resumeData.json and
// public/images/books/. Runs in the deploy workflow; run `npm run reading` to refresh by hand.
// Nothing is written unless everything was fetched and understood.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataFile = path.join(root, 'public/resumeData.json');
const coverDir = path.join(root, 'public/images/books');

const USER_ID = '44505290';
const params = new URLSearchParams({
  shelf: 'currently-reading',
  sort: 'date_added',
  order: 'd',
  num_books: '3',
  cover_size: 'small',
  show_cover: '1',
  show_title: '1',
  show_author: '1',
  widget_id: String(Date.now()), // Goodreads caches the shelf per widget id, so never reuse one
});

async function get(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (response.status !== 200) throw new Error(`${response.status} from ${url}`);
  return response;
}

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" };
const decode = (text) => text.replace(/&(amp|lt|gt|quot|#39);/g, (_, name) => entities[name]).trim();

function parseShelf(script) {
  const literal = script.match(/widget_code = '((?:[^'\\]|\\.)*)'/s)?.[1];
  const html = literal?.replace(/\\(.)/gs, (_, char) => (char === 'n' ? '\n' : char));
  if (!html?.includes('gr_custom_container_')) throw new Error('Goodreads did not return a shelf');

  return html.split('gr_custom_each_container_').slice(1).map((block) => {
    const title = block.match(/gr_custom_title_\d+">\s*<a[^>]*>([^<]+)</)?.[1];
    const author = block.match(/gr_custom_author_\d+">\s*by\s*<a[^>]*>([^<]+)</)?.[1];
    const [, cover, id] = block.match(/src="(https:\/\/[^"]+\/books\/\d+l\/(\d+))\._S\w+_\.jpg"/) ?? [];
    if (!title || !author) throw new Error('The Goodreads widget format has changed');
    return {
      // Subtitles are often longer than the title, so keep only the part before the colon.
      title: decode(title).split(/:\s/)[0],
      author: decode(author).replace(/\s+/g, ' '),
      ...(id && {
        url: `https://www.goodreads.com/book/show/${id}`,
        image: `/images/books/${id}.jpg`,
        coverUrl: `${cover}._SY240_.jpg`,
      }),
    };
  });
}

const books = parseShelf(await (await get(`https://www.goodreads.com/review/custom_widget/${USER_ID}?${params}`)).text());

const covers = new Map();
for (const { image, coverUrl } of books) {
  if (coverUrl) covers.set(path.basename(image), Buffer.from(await (await get(coverUrl)).arrayBuffer()));
}

// Replace only this list, so the rest of the hand-written file keeps its formatting.
const lines = books.map(({ coverUrl, ...book }) => `\n        ${JSON.stringify(book)}`).join(',');
const before = fs.readFileSync(dataFile, 'utf8');
const list = /("currentlyReading": \[)[\s\S]*?(\n {6}\])/;
if (!list.test(before)) throw new Error('No "currentlyReading" list found in resumeData.json');
const after = before.replace(list, (_, open, close) => open + lines + close);
JSON.parse(after);

fs.mkdirSync(coverDir, { recursive: true });
for (const file of fs.readdirSync(coverDir)) {
  if (file.endsWith('.jpg') && !covers.has(file)) fs.rmSync(path.join(coverDir, file));
}
for (const [file, bytes] of covers) fs.writeFileSync(path.join(coverDir, file), bytes);
fs.writeFileSync(dataFile, after);

console.log(`Currently reading: ${books.map((book) => book.title).join(', ') || 'nothing'}`);
