#!/usr/bin/env node
// Copies the installed style into an app's served folders, as the app's bridgewater.json says.
// Apps install the style from a release tag (github:drakebridgewater/style.bridgewater#v2.1.0) and run
//   bridgewater-copy [--config <file>]
// from an npm script (prebuild, predev or postinstall). The config is the nearest bridgewater.json at or
// above the current folder; its paths are relative to it. See "Using it in another app" in the README.
import { copyFileSync, cpSync, existsSync, mkdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

const PKG = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SIGS = ['teal', 'green', 'purple', 'amber', 'orange', 'pink'];

// What "include" can name, and where each one is in the package. shapes.json is read out of bundle.js:
// the mark, logotype, icon, skyline and site-name geometry, for apps that draw the components on the server.
const FILES = {
  'bridgewater.css': 'components/bridgewater.css',
  'bundle.js': 'components/bundle.js',
  'index.d.ts': 'components/index.d.ts',
  'plain.css': 'components/plain.css',
  'theme.js': 'components/theme.js',
  'tokens.css': 'tokens.css',
  'tokens.json': 'tokens.json',
  'tokens.mjs': 'tokens.mjs',
  fonts: 'components/fonts',
  'shapes.json': null,
};
const ICONS = ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'og-image.png'];

function findConfig(start) {
  for (let dir = resolve(start); ; dir = dirname(dir)) {
    const file = join(dir, 'bridgewater.json');
    if (existsSync(file)) return file;
    if (dirname(dir) === dir) return null;
  }
}

function shapes(bundleJs) {
  const d = /^\s*var D = (\{.*\});$/m.exec(bundleJs)?.[1];
  if (!d) throw new Error("Couldn't find the shape data (var D = {...}) in components/bundle.js");
  const out = JSON.parse(d);
  const glyphs = /^\s*var GLYPHS = (\{[\s\S]*?\n\s*\});$/m.exec(bundleJs)?.[1];
  if (glyphs) out.glyphs = runInNewContext(`(${glyphs})`);
  return JSON.stringify(out) + '\n';
}

export function copy(configFile) {
  const c = JSON.parse(readFileSync(configFile, 'utf8'));
  const base = dirname(configFile);
  const fail = (msg) => {
    throw new Error(`${configFile}: ${msg}`);
  };
  if (!SIGS.includes(c.sig)) fail(`"sig" must be one of ${SIGS.join(', ')}.`);
  if (!c.styles) fail('"styles" is required: the folder the stylesheet and fonts go in, e.g. "public/brand".');
  const include = c.include ?? ['bridgewater.css', 'fonts'];
  for (const name of include) if (!(name in FILES)) fail(`"include" names ${name}; it can name ${Object.keys(FILES).join(', ')}.`);
  const pkg = JSON.parse(readFileSync(join(PKG, 'package.json'), 'utf8'));
  const src = (p) => join(PKG, p);
  const missing = include.filter((n) => FILES[n] && !existsSync(src(FILES[n])));
  if (missing.length) fail(`style.bridgewater ${pkg.version} has no ${missing.join(', ')}.`);

  // The styles folder belongs to the copy: it is emptied each run, so files a release dropped don't linger.
  const styles = join(base, c.styles);
  rmSync(styles, { recursive: true, force: true });
  mkdirSync(styles, { recursive: true });
  for (const name of include) {
    const to = join(styles, name);
    if (name === 'shapes.json') writeFileSync(to, shapes(readFileSync(src(FILES['bundle.js']), 'utf8')));
    else if (name === 'fonts') cpSync(src(FILES.fonts), to, { recursive: true });
    else copyFileSync(src(FILES[name]), to);
  }

  if (c.icons) {
    // The favicon, app icons and social card drawn in the app's hue; teal is the top-level set.
    const fav = src('assets/Favicons');
    const hue = join(fav, c.sig);
    const icons = join(base, c.icons);
    mkdirSync(icons, { recursive: true });
    for (const name of ICONS) {
      const own = join(hue, name);
      const top = name === 'favicon.svg' && c.sig !== 'teal' ? `favicon-${c.sig}.svg` : name;
      copyFileSync(existsSync(own) ? own : join(fav, top), join(icons, name));
    }
    // The style's manifest with the app's own fields over it. Leave "manifest" out to keep a hand-written one.
    if (c.manifest) {
      const manifest = JSON.parse(readFileSync(join(fav, 'site.webmanifest.json'), 'utf8'));
      writeFileSync(join(icons, 'site.webmanifest'), JSON.stringify({ ...manifest, ...c.manifest }, null, 2) + '\n');
    }
  }

  writeFileSync(join(styles, 'VERSION'), `style.bridgewater ${pkg.version}\nCopied from node_modules by bridgewater-copy; change the version in package.json, not these files.\n`);
  return { version: pkg.version, styles };
}

// Run directly or through the npm bin link (a symlink to this file).
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const args = process.argv.slice(2);
  const at = args.indexOf('--config');
  const file = at === -1 ? findConfig(process.cwd()) : resolve(args[at + 1]);
  if (!file || !existsSync(file)) {
    console.error('bridgewater-copy: no bridgewater.json here or above. See "Using it in another app" in the style README.');
    process.exit(1);
  }
  try {
    const { version, styles } = copy(file);
    console.log(`bridgewater-copy: style.bridgewater ${version} -> ${styles}`);
  } catch (e) {
    console.error(`bridgewater-copy: ${e.message}`);
    process.exit(1);
  }
}
