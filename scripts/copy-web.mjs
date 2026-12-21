import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';

const rootDir = process.cwd();
const wwwDir = resolve(rootDir, 'www');

const assetsToCopy = [
  'index.html',
  'styles.css',
  'app.js',
  'privacy-policy.html',
  'favicon.png',
  'apple-touch-icon.png',
  'data',
];

rmSync(wwwDir, { recursive: true, force: true });
mkdirSync(wwwDir, { recursive: true });

for (const item of assetsToCopy) {
  const src = resolve(rootDir, item);
  const dest = resolve(wwwDir, item);
  if (!existsSync(src)) {
    throw new Error(`Missing required web asset: ${item}`);
  }
  cpSync(src, dest, { recursive: true });
}

console.log(`Copied ${assetsToCopy.join(', ')} into www/`);
