import fs from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
const required = [
  'index.html',
  'manifest.webmanifest',
  'sw.js',
  'otv-icon.svg',
  'textures/block_foundation.jpg',
  'textures/block_stone.jpg',
  'textures/block_dirt.jpg',
  'textures/block_grass.png',
  'textures/expr_normal.png',
  'textures/player_skin.png',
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

const scriptRefs = [...html.matchAll(/(?:src|href)=[\"']([^\"']+)[\"']/g)].map((match) => match[1]);
if (scriptRefs.some((ref) => ref.startsWith('/assets/'))) {
  throw new Error('A production asset still uses a domain-root path and will break on project Pages URLs.');
}

console.log('Production bundle and texture smoke check passed.');
console.log(`Verified: ${required.join(', ')} and ${bundles.length} bundled asset(s).`);
