import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Files in public/ keep their names between releases and Cloudflare caches them for weeks,
// so give each stylesheet URL a content hash that changes whenever the file does.
const fingerprintPublicCss = {
  name: 'fingerprint-public-css',
  apply: 'build',
  transformIndexHtml: (html) =>
    html.replace(/href="(\/css\/[^"?]+\.css)"/g, (_, url) => {
      const file = readFileSync(new URL(`./public${url}`, import.meta.url));
      const hash = createHash('sha256').update(file).digest('hex').slice(0, 10);
      return `href="${url}?v=${hash}"`;
    }),
};

export default defineConfig({
  plugins: [react(), fingerprintPublicCss],
  base: '/',
});
