#!/usr/bin/env node
// Renders every PNG in assets/Favicons and its per-hue folders from its SVG with rsvg-convert (brew install librsvg), then records
// the colors they were rendered with in assets-src/png-colors.json.
//   node scripts/pngs.mjs   (npm run pngs)
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// Each PNG and the SVG in assets/Favicons it is rendered from. The SVGs are built from assets-src/Favicons.
export const PNGS = [
  { png: 'favicon-16.png', svg: 'favicon.svg', width: 16 },
  { png: 'favicon-32.png', svg: 'favicon.svg', width: 32 },
  { png: 'favicon-48.png', svg: 'favicon.svg', width: 48 },
  { png: 'apple-touch-icon.png', svg: 'apple-touch-icon.svg', width: 180 },
  { png: 'icon-192.png', svg: 'app-icon.svg', width: 192 },
  { png: 'icon-512.png', svg: 'app-icon.svg', width: 512 },
  { png: 'icon-maskable-512.png', svg: 'app-icon-maskable.svg', width: 512 },
  { png: 'og-image.png', svg: 'og-image.svg', width: 1200 },
];

// The set each other signature hue gets in assets/Favicons/<hue>/, drawn from that folder's SVGs, so a site
// with that signature can copy the folder whole. Teal's set is the top level of assets/Favicons.
export const HUE_PNGS = PNGS.filter((p) => !['favicon-16.png', 'favicon-48.png'].includes(p.png));

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const dir = join(root, 'assets/Favicons');
  try {
    execFileSync('rsvg-convert', ['--version'], { stdio: 'ignore' });
  } catch {
    console.error('npm run pngs needs rsvg-convert: brew install librsvg');
    process.exit(1);
  }
  // Write the SVGs with today's colors and record those colors, then render the PNGs from them.
  execFileSync('node', [join(root, 'scripts/build.mjs'), '--pngs-rendered'], { stdio: 'inherit' });
  const { color } = JSON.parse(readFileSync(join(root, 'tokens.json'), 'utf8'));
  const sets = [['', PNGS], ...color.signatures.slice(1).map((s) => [`${s.id}/`, HUE_PNGS])];
  for (const [folder, pngs] of sets)
    for (const { png, svg, width } of pngs) {
      execFileSync('rsvg-convert', ['-w', String(width), join(dir, folder + svg), '-o', join(dir, folder + png)]);
      console.log(`wrote assets/Favicons/${folder}${png}`);
    }
}
