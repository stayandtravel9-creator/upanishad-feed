// Run after `expo export --platform web`. Turns the exported site in dist/
// into an installable app: adds the manifest, icons and offline support.
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const build = Date.now().toString(36);

for (const f of ['manifest.json', 'icon-192.png', 'icon-512.png', 'icon-180.png']) copyFileSync(join(root, 'pwa', f), join(dist, f));
writeFileSync(join(dist, 'sw.js'), readFileSync(join(root, 'pwa', 'sw.js'), 'utf8').replace('__BUILD__', build));

const head = `
    <link rel="manifest" href="/manifest.json" />
    <meta name="theme-color" content="#062A30" />
    <meta name="apple-mobile-web-app-capable" content="yes" />
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
    <meta name="apple-mobile-web-app-title" content="Upanishad" />
    <link rel="apple-touch-icon" href="/icon-180.png" />
    <meta name="description" content="One verse of the Katha Upanishad at a time. Written in Kashi." />
    <style>html, body { background: #062A30; overscroll-behavior: none; }</style>`;
const register = `
    <script>
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
      }
    </script>`;

const file = join(dist, 'index.html');
let html = readFileSync(file, 'utf8');
if (!html.includes('rel="manifest"')) {
  html = html.replace('</head>', head + '\n  </head>').replace('</body>', register + '\n  </body>');
  html = html.replace(/<title>.*?<\/title>/, '<title>Upanishad</title>');
  writeFileSync(file, html);
}
console.log('PWA files added to dist/ (build ' + build + ')');
