import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

// Load content data
const data = JSON.parse(
  fs.readFileSync(path.join(root, 'public/resumeData.json'), 'utf-8')
);

// Import the SSR bundle built by `vite build --ssr`
const { render } = await import(path.join(root, 'dist/server/entry-server.mjs'));

// Render app to HTML string
const appHtml = render(data);

// Read the client-side built index.html
let html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf-8');

// Inject pre-rendered HTML and inline data for hydration (eliminates the JSON fetch on load)
html = html.replace(
  '<div id="root"></div>',
  // A function, so "$" in the content is not treated as a replacement pattern. "<" is escaped
  // so that text such as a book title can never close the script tag.
  () => `<div id="root">${appHtml}</div>\n    <script>window.__RESUME_DATA__=${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`
);

fs.writeFileSync(path.join(root, 'dist/index.html'), html);

// Clean up server bundle — not needed in the deployed output
fs.rmSync(path.join(root, 'dist/server'), { recursive: true, force: true });

console.log('Prerender complete.');
