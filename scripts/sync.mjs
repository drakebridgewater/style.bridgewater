#!/usr/bin/env node
// Copies a released version of the style into an app, as that app's bridgewater.json describes.
// Every app runs this one script from its sibling checkout of this repo instead of keeping its own copy:
//   node ../bridgewater-brand/scripts/sync.mjs [--app <dir>] [--version <range>] [--dry-run]
// The app is the nearest folder at or above the current one that holds a bridgewater.json, or --app.
// The files come from the newest release tag that matches the app's "version" range, never from
// this checkout's working tree, so unreleased work on main never reaches an app. See SYNC.md.
import { execFileSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';

export const BRAND = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const CONFIG = 'bridgewater.json';
export const SIGS = ['teal', 'green', 'purple', 'amber', 'orange', 'pink'];

// What "include" can name, and where each one lives in a release. shapes.json is not a file in the
// release: it is the mark, logotype, icon, skyline and site-name geometry, read out of bundle.js
// so a server-rendered app can draw the same SVGs.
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

const git = (...args) => execFileSync('git', ['-C', BRAND, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

/* ---------- versions ---------- */

export const parse = (v) => {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(v).trim());
  return m ? m.slice(1).map(Number) : null;
};
export const compare = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
export const format = (v) => v.join('.');

// "^2" or "^2.1" (same major), "~2.1" (same minor), "2.1.0" (exactly), "latest" (anything).
export function satisfies(v, range) {
  range = String(range).trim();
  if (range === 'latest' || range === '*') return true;
  const m = /^([~^]?)(\d+)(?:\.(\d+))?(?:\.(\d+))?$/.exec(range);
  if (!m) throw new Error(`Can't read the version range "${range}": use ^2, ~2.1, 2.1.0 or latest.`);
  const [, op, ...rest] = m;
  const want = rest.map((n) => (n === undefined ? 0 : Number(n)));
  if (!op) return compare(v, want) === 0;
  if (compare(v, want) < 0) return false;
  return op === '^' ? v[0] === want[0] : v[0] === want[0] && v[1] === want[1];
}

// Every release tag (vX.Y.Z), newest first. Fetches tags first so a stale checkout still sees new releases.
export function releases({ fetch = true } = {}) {
  if (fetch) {
    try {
      execFileSync('git', ['-C', BRAND, 'fetch', '--tags', '--quiet'], {
        stdio: 'ignore',
        timeout: 20000,
        env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GIT_SSH_COMMAND: process.env.GIT_SSH_COMMAND ?? 'ssh -o BatchMode=yes -o ConnectTimeout=10' },
      });
    } catch {
      console.warn('Could not fetch tags (offline?); using the tags this checkout already has.');
    }
  }
  return git('tag', '--list', 'v*')
    .split('\n')
    .map((t) => ({ tag: t, version: parse(t) }))
    .filter((r) => r.version)
    .sort((a, b) => compare(b.version, a.version));
}

export const newest = (range, all = releases()) => all.find((r) => satisfies(r.version, range)) ?? null;

/* ---------- the app ---------- */

export function findApp(start = process.cwd()) {
  for (let dir = resolve(start); ; dir = dirname(dir)) {
    if (existsSync(join(dir, CONFIG))) return dir;
    if (dirname(dir) === dir) return null;
  }
}

export function readConfig(app) {
  const file = join(app, CONFIG);
  const c = JSON.parse(readFileSync(file, 'utf8'));
  const fail = (msg) => {
    throw new Error(`${relative(process.cwd(), file) || file}: ${msg}`);
  };
  if (!c.version) fail('"version" is required, e.g. "^2".');
  satisfies([0, 0, 0], c.version); // throws on a range it can't read
  if (!SIGS.includes(c.sig)) fail(`"sig" must be one of ${SIGS.join(', ')}.`);
  if (!c.styles) fail('"styles" is required: the folder the stylesheet and fonts go in, e.g. "public/brand".');
  const include = c.include ?? ['bridgewater.css', 'fonts'];
  for (const name of include) if (!(name in FILES)) fail(`"include" names ${name}; it can name ${Object.keys(FILES).join(', ')}.`);
  if (c.manifest !== undefined && c.manifest !== false && typeof c.manifest !== 'object') fail('"manifest" is an object of fields or false.');
  return { ...c, include };
}

// The release an app has, from the VERSION file this script writes. Older hand-written syncs wrote
// "style.bridgewater 1.1.0 (v2.0.0)", where the tag in brackets is the truth.
export function installed(app, config = readConfig(app)) {
  const file = join(app, config.styles, 'VERSION');
  if (!existsSync(file)) return null;
  const text = readFileSync(file, 'utf8');
  const tag = /\(v(\d+\.\d+\.\d+)(-\d+-g[0-9a-f]+)?\)/.exec(text);
  const plain = /style\.bridgewater (\d+\.\d+\.\d+)/.exec(text);
  const v = parse(tag ? tag[1] : plain?.[1] ?? '');
  return v ? { version: v, exact: !(tag && tag[2]) } : null;
}

/* ---------- sync ---------- */

// The geometry the components draw, read from bundle.js: D is JSON, GLYPHS (2.0+) a JS literal.
function shapes(bundleJs) {
  const d = /^\s*var D = (\{.*\});$/m.exec(bundleJs)?.[1];
  if (!d) throw new Error("Couldn't find the shape data (var D = {...}) in components/bundle.js");
  const out = JSON.parse(d);
  const glyphs = /^\s*var GLYPHS = (\{[\s\S]*?\n\s*\});$/m.exec(bundleJs)?.[1];
  if (glyphs) out.glyphs = runInNewContext(`(${glyphs})`);
  return JSON.stringify(out) + '\n';
}

export function sync(app, { version: rangeOverride, dryRun = false, quiet = false, all } = {}) {
  const config = readConfig(app);
  const range = rangeOverride ?? config.version;
  const rel = newest(range, all);
  if (!rel) throw new Error(`No release matches "${range}". Releases: ${releases({ fetch: false }).map((r) => r.tag).join(', ') || 'none'}.`);
  const log = quiet ? () => {} : (msg) => console.log(msg);
  const styles = join(app, config.styles);
  const icons = config.icons ? join(app, config.icons) : null;

  // The release's files, from the tag itself.
  const tmp = mkdtempSync(join(tmpdir(), 'bw-sync-'));
  try {
    const tar = execFileSync('git', ['-C', BRAND, 'archive', '--format=tar', rel.tag], { maxBuffer: 1 << 30 });
    execFileSync('tar', ['-x', '-C', tmp], { input: tar, maxBuffer: 1 << 30 });
    const src = (p) => join(tmp, p);

    const missing = config.include.filter((n) => FILES[n] && !existsSync(src(FILES[n])));
    if (missing.length) throw new Error(`${rel.tag} has no ${missing.join(', ')}. Ask for a newer release in "version", or drop them from "include".`);

    const plan = [...config.include.map((n) => `${config.styles}/${n}`)];
    if (icons) plan.push(...ICONS.map((n) => `${config.icons}/${n}`));
    if (icons && config.manifest) plan.push(`${config.icons}/site.webmanifest`);
    if (dryRun) {
      log(`Would sync style.bridgewater ${rel.tag} (${config.sig}) into ${app}:\n  ${plan.join('\n  ')}`);
      return { tag: rel.tag, version: rel.version, files: plan };
    }

    // The styles folder belongs to the sync: empty it so files a release dropped don't linger.
    rmSync(styles, { recursive: true, force: true });
    mkdirSync(styles, { recursive: true });
    for (const name of config.include) {
      const to = join(styles, name);
      if (name === 'shapes.json') writeFileSync(to, shapes(readFileSync(src(FILES['bundle.js']), 'utf8')));
      else if (name === 'fonts') cpSync(src(FILES.fonts), to, { recursive: true });
      else copyFileSync(src(FILES[name]), to);
    }

    if (icons) {
      // The set drawn in the app's hue. Releases before per-hue sets (and teal, which is the top
      // level) have only the teal PNGs and favicon-<hue>.svg at the top of assets/Favicons.
      const fav = src('assets/Favicons');
      const hue = join(fav, config.sig);
      if (config.sig !== 'teal' && !existsSync(hue)) console.warn(`${rel.tag} has no ${config.sig} icon set; using its teal PNGs.`);
      mkdirSync(icons, { recursive: true });
      for (const name of ICONS) {
        const own = join(hue, name);
        const top = name === 'favicon.svg' && config.sig !== 'teal' ? `favicon-${config.sig}.svg` : name;
        copyFileSync(existsSync(own) ? own : join(fav, top), join(icons, name));
      }
      // The manifest: the release's, with the app's own fields over it. Leave "manifest" out (or
      // false) to keep a hand-written one.
      if (config.manifest) {
        const base = JSON.parse(readFileSync(join(fav, 'site.webmanifest.json'), 'utf8'));
        writeFileSync(join(icons, 'site.webmanifest'), JSON.stringify({ ...base, ...config.manifest }, null, 2) + '\n');
      }
    }

    writeFileSync(
      join(styles, 'VERSION'),
      `style.bridgewater ${format(rel.version)} (${rel.tag})\n` +
        `Synced by bridgewater-brand/scripts/sync.mjs from ${CONFIG} (${config.sig}, ${range}). Edit the style repo, not these files.\n`,
    );
    log(`Synced style.bridgewater ${rel.tag} (${config.sig}) into ${app}`);
    return { tag: rel.tag, version: rel.version, files: plan };
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
}

/* ---------- CLI ---------- */

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const opt = (name) => {
    const i = args.indexOf(name);
    return i === -1 ? undefined : args[i + 1];
  };
  if (args.includes('--help') || args.includes('-h')) {
    console.log('Usage: node scripts/sync.mjs [--app <dir>] [--version <range>] [--dry-run]\nSee SYNC.md in the style repo.');
    process.exit(0);
  }
  const app = opt('--app') ? resolve(opt('--app')) : findApp();
  if (!app || !existsSync(join(app, CONFIG))) {
    console.error(`No ${CONFIG} found${opt('--app') ? ` in ${opt('--app')}` : ' here or above'}. See SYNC.md in the style repo for what goes in it.`);
    process.exit(1);
  }
  try {
    sync(app, { version: opt('--version'), dryRun: args.includes('--dry-run') });
  } catch (e) {
    console.error(e.message);
    process.exit(1);
  }
}
