import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const required = [
  'index.html',
  'manifest.webmanifest',
  'sw.js',
  'otv-icon.svg',
];

for (const file of required) {
  const target = path.join(dist, file);
  if (!fs.existsSync(target)) {
    throw new Error(`Missing production asset: dist/${file}`);
  }
}

const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const manifest = JSON.parse(
  fs.readFileSync(path.join(dist, 'manifest.webmanifest'), 'utf8')
);

if (/(?:src|href)=["']\/(?!\/)/i.test(html)) {
  throw new Error('The production HTML contains root-absolute asset URLs; use relative paths for GitHub Pages.');
}

if (!html.includes('manifest.webmanifest')) {
  throw new Error('The production HTML does not reference the PWA manifest.');
}

if (!manifest.name || !manifest.start_url || !manifest.scope || !Array.isArray(manifest.icons) || manifest.icons.length === 0) {
  throw new Error('The PWA manifest is missing required install metadata.');
}

const assetsDir = path.join(dist, 'assets');
if (!fs.existsSync(assetsDir)) {
  throw new Error('The Vite assets directory was not generated.');
}

const bundles = fs.readdirSync(assetsDir);
if (!bundles.some((name) => name.endsWith('.js')) || !bundles.some((name) => name.endsWith('.css'))) {
  throw new Error('The production JavaScript or CSS bundle is missing.');
}

console.log('Production bundle smoke check passed.');
console.log(`Verified: ${required.join(', ')} and ${bundles.length} bundled asset(s).`);
