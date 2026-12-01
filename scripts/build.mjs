#!/usr/bin/env node
// Builds every color output from tokens.json, the one source of truth.
//   node scripts/build.mjs                  write the outputs
//   node scripts/build.mjs --check          exit 1 if any output is out of date (CI)
//   node scripts/build.mjs --pngs-rendered  record that the PNGs were re-rendered with today's colors
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { PNGS, HUE_PNGS } from './pngs.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const tokens = JSON.parse(read('tokens.json'));
const pkg = JSON.parse(read('package.json'));
const { color } = tokens;

const GENERATED = 'Generated from tokens.json by scripts/build.mjs. Do not edit; change tokens.json and run npm run build.';
const themes = color.themes.map((t) => t.id);
const ref = (v) => (typeof v === 'string' && /^\{.+\}$/.test(v) ? v.slice(1, -1) : null);
const cssValue = (v) => (ref(v) ? `var(--${ref(v)})` : v);
// Illustration shades are colors for the static assets only: they resolve like tokens but are not CSS variables.
const illustration = color.illustration ?? [];
const byName = Object.fromEntries([...color.tokens, ...illustration].map((t) => [t.name, t]));

// The hex a token resolves to in a theme, following {alias} references.
function resolve(name, theme, seen = []) {
  if (seen.includes(name)) throw new Error(`Alias loop: ${[...seen, name].join(' -> ')}`);
  const t = byName[name];
  if (!t) throw new Error(`Unknown color token {${name}}${seen.length ? ` in ${seen.at(-1)}` : ''}`);
  const v = typeof t.value === 'object' ? t.value[theme] : t.value;
  if (v === undefined) throw new Error(`${name} has no ${theme} value`);
  return ref(v) ? resolve(ref(v), theme, [...seen, name]) : v;
}

function validate() {
  const names = [...color.tokens, ...illustration].map((t) => t.name);
  const dup = names.find((n, i) => names.indexOf(n) !== i);
  if (dup) throw new Error(`Color token ${dup} is defined twice`);
  for (const t of [...color.tokens, ...illustration]) {
    for (const theme of themes) {
      const hex = resolve(t.name, theme);
      if (!/^#[0-9a-f]{6}$/.test(hex)) throw new Error(`${t.name} (${theme}) is ${hex}: use lowercase #rrggbb`);
    }
  }
  for (const s of color.signatures) for (const v of Object.values(s.tokens)) resolve(ref(v), themes[0]);
}

// Every theme block declares its scheme as well as its tokens, so the surfaces the browser
// paints itself (dialog and form-control defaults, scrollbars, ::selection, autofill) follow
// the theme instead of staying light underneath dark tokens.
function themeVars(theme, indent) {
  return [
    `${indent}color-scheme: ${theme};`,
    ...color.tokens.map((t) => {
      const v = typeof t.value === 'object' ? t.value[theme] : t.value;
      return `${indent}--${t.name}: ${cssValue(v)};`;
    }),
  ].join('\n');
}

function tokensCss() {
  const fam = tokens.type.families;
  const styles = tokens.type.groups.flatMap((g) => g.styles.map((s) => ({ ...s, family: g.family })));
  const scale = (group) => tokens[group].tokens.map((t) => `  --${t.name}: ${t.value};`);
  const dark = themes[1];
  return [
    `/* Bridgewater tokens ${pkg.version}. ${GENERATED} Load before bundle.css. */`,
    ':root {',
    themeVars(themes[0], '  '),
    `  --font-sans: ${fam.sans};`,
    `  --font-mono: ${fam.mono};`,
    '  /* Type styles as font shorthands: font: var(--type-body). Sizes and leading from tokens.json. */',
    ...styles.map((s) => `  --type-${s.name}: ${s.fontWeight} ${s.fontSize}/${s.lineHeight} var(--font-${s.family});`),
    ...['spacing', 'radius', 'stroke', 'size'].flatMap(scale),
    '}',
    `:root[data-theme="${dark}"] {`,
    themeVars(dark, '  '),
    '}',
    '@media (prefers-color-scheme: dark) {',
    `  :root:not([data-theme="${themes[0]}"]) {`,
    themeVars(dark, '    '),
    '  }',
    '}',
    '/* Signature: one hue per site, set with data-sig on html (or on any element to preview another site). */',
    ...color.signatures.map(
      (s) =>
        `:root[data-sig="${s.id}"], [data-sig="${s.id}"] { ${Object.entries(s.tokens)
          .map(([k, v]) => `--${k}: ${cssValue(v)};`)
          .join(' ')} }`,
    ),
    '',
  ].join('\n');
}

function tokensMjs() {
  const colors = Object.fromEntries(
    themes.map((theme) => [theme, Object.fromEntries(color.tokens.map((t) => [t.name, resolve(t.name, theme)]))]),
  );
  const signatures = Object.fromEntries(
    color.signatures.map((s) => [s.id, Object.fromEntries(Object.entries(s.tokens).map(([k, v]) => [k, ref(v)]))]),
  );
  return [
    `// Bridgewater tokens ${pkg.version}. ${GENERATED}`,
    `export const version = ${JSON.stringify(pkg.version)};`,
    '/** Every color token as a resolved hex, per theme: colors.dark.teal. */',
    `export const colors = ${JSON.stringify(colors, null, 2)};`,
    '/** Which role token each sig-* token points at, per signature hue. */',
    `export const signatures = ${JSON.stringify(signatures, null, 2)};`,
    '/** The resolved hex of a signature token: sig("pink", "sig-fill", "dark"). */',
    'export function sig(hue, token, theme = "light") { return colors[theme][signatures[hue][token]]; }',
    '',
  ].join('\n');
}

function tokensDts() {
  const q = (xs) => xs.map((x) => JSON.stringify(x)).join(' | ');
  return [
    `// ${GENERATED}`,
    `export type Theme = ${q(themes)};`,
    `export type ColorToken = ${q(color.tokens.map((t) => t.name))};`,
    `export type Signature = ${q(color.signatures.map((s) => s.id))};`,
    `export type SignatureToken = ${q(Object.keys(color.signatures[0].tokens))};`,
    'export declare const version: string;',
    'export declare const colors: Record<Theme, Record<ColorToken, string>>;',
    'export declare const signatures: Record<Signature, Record<SignatureToken, ColorToken>>;',
    'export declare function sig(hue: Signature, token: SignatureToken, theme?: Theme): string;',
    '',
  ].join('\n');
}

// The color table in README.md, between the colors:start and colors:end markers.
function readmeTable(readme) {
  const start = '<!-- colors:start -->';
  const end = '<!-- colors:end -->';
  const a = readme.indexOf(start);
  const b = readme.indexOf(end);
  if (a < 0 || b < a) throw new Error('README.md is missing the colors:start / colors:end markers');
  const cell = (name, theme) => {
    const t = byName[name];
    const hex = resolve(name, theme);
    const via = typeof t.value === 'string' ? ` (${ref(t.value)})` : '';
    return `\`${hex}\`${via}`;
  };
  const rows = color.tokens.map(
    (t) => `| \`${t.name}\` | ${themes.map((th) => cell(t.name, th)).join(' | ')} | ${t.usage.replace(/\|/g, '\\|')} |`,
  );
  const sigCols = Object.keys(color.signatures[0].tokens);
  const sigRows = color.signatures.map(
    (s) => `| \`${s.id}\` | ${sigCols.map((k) => `\`${ref(s.tokens[k])}\``).join(' | ')} | ${s.usage} |`,
  );
  const table = [
    start,
    `<!-- ${GENERATED} -->`,
    '',
    `| Token | ${color.themes.map((t) => t.name).join(' | ')} | Use |`,
    `|---|${themes.map(() => '---|').join('')}---|`,
    ...rows,
    '',
    'Signatures, set with `data-sig` on `html` or `Bridgewater.init({ sig })`:',
    '',
    `| \`data-sig\` | ${sigCols.map((k) => `\`${k}\``).join(' | ')} | Site |`,
    `|---|${sigCols.map(() => '---|').join('')}---|`,
    ...sigRows,
    ...(illustration.length
      ? [
          '',
          'Illustration shades, for the static files in `assets/` only (not CSS variables):',
          '',
          `| Shade | ${color.themes.map((t) => t.name).join(' | ')} | Use |`,
          `|---|${themes.map(() => '---|').join('')}---|`,
          ...illustration.map((t) => `| \`${t.name}\` | ${themes.map((th) => cell(t.name, th)).join(' | ')} | ${t.usage.replace(/\|/g, '\\|')} |`),
        ]
      : []),
    end,
  ].join('\n');
  return readme.slice(0, a) + table + readme.slice(b + end.length);
}

// Static assets. Every file in assets-src/<folder>/ is a template: {token} becomes that token's hex in the
// output's theme, {token@theme} pins a theme. The folder decides which files a template makes:
const ASSET_SRC = 'assets-src';
const [light, dark] = themes;
const HUE_SVGS = new Set(HUE_PNGS.map((p) => p.svg));
const withSuffix = (file, suffix) => file.replace(/(\.[a-z]+)$/, `${suffix}$1`);
function assetJobs(dir, file) {
  const path = `${dir}/${file}`;
  if (file.endsWith('.md')) return [{ out: path, theme: light }];
  // Logos and Illustration: one file per theme, name.svg and name-dark.svg.
  if (dir === 'Logos' || dir === 'Illustration')
    return themes.map((th) => ({ out: th === light ? path : withSuffix(path, `-${th}`), theme: th }));
  // Icons: fixed ink on the light page.
  if (dir === 'Icons') return [{ out: path, theme: light }];
  // Favicons: a dark tile. favicon.svg comes once per signature hue: favicon.svg (teal), favicon-pink.svg, ...
  // Every SVG the PNGs are drawn from also comes once per other hue in its own folder: Favicons/pink/app-icon.svg.
  if (dir === 'Favicons') {
    if (!file.endsWith('.svg')) return [{ out: path, theme: dark }];
    const [teal, ...hues] = color.signatures;
    return [
      { out: path, theme: dark, sig: teal },
      ...(file === 'favicon.svg' ? hues.map((s) => ({ out: withSuffix(path, `-${s.id}`), theme: dark, sig: s })) : []),
      ...(HUE_SVGS.has(file) ? hues.map((s) => ({ out: `${dir}/${s.id}/${file}`, theme: dark, sig: s })) : []),
    ];
  }
  throw new Error(`${ASSET_SRC}/${dir} has no rule in assetJobs`);
}

// {include:Folder/file.svg} inlines another template's drawing (its <svg> and <title> dropped), so a
// composite like the social image reuses the logo's geometry instead of copying it.
function includes(template, where, seen = [where]) {
  return template.replace(/\{include:([^}]+)\}/g, (_, path) => {
    const src = `${ASSET_SRC}/${path}`;
    if (seen.includes(src)) throw new Error(`${where}: include loop through ${src}`);
    if (!existsSync(join(root, src))) throw new Error(`${where}: {include:${path}} names no template`);
    const svg = read(src).replace(/^<svg[^>]*>|<\/svg>\s*$|<title>[\s\S]*?<\/title>/g, '');
    return includes(svg, src, [...seen, src]);
  });
}

// {sig}, {sig-bright} and the other sig-* names take the job's signature hue, teal unless it names another.
function renderAsset(template, { theme, sig = color.signatures[0] }, where) {
  return includes(template, where).replace(/\{([a-z][a-z0-9-]*)(?:@([a-z]+))?\}/g, (_, name, pinned) => {
    const th = pinned ?? theme;
    if (!themes.includes(th)) throw new Error(`${where}: unknown theme in {${name}@${pinned}}`);
    return resolve(sig.tokens[name] ? ref(sig.tokens[name]) : name, th);
  });
}

// An SVG may carry a C2PA provenance block from the tool that first wrote it. Carry it over so a rebuild
// with unchanged colors is byte-identical. After a color change its content hash no longer matches, which
// is what C2PA readers should report: the file was changed after it was signed.
function keepProvenance(svg, current) {
  const m = current?.match(/^<svg[^>]*?( xmlns:c2pa="[^"]*")>(<metadata>[\s\S]*?<\/metadata>)/);
  return m ? svg.replace(/^<svg([^>]*)>/, `<svg$1${m[1]}>${m[2]}`) : svg;
}

function assets() {
  const out = {};
  for (const dir of readdirSync(join(root, ASSET_SRC), { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const file of readdirSync(join(root, ASSET_SRC, dir.name)).sort()) {
      const template = read(`${ASSET_SRC}/${dir.name}/${file}`);
      for (const job of assetJobs(dir.name, file)) {
        const path = `assets/${job.out}`;
        if (out[path]) throw new Error(`${path} is made by two templates`);
        const current = existsSync(join(root, path)) ? read(path) : null;
        const content = renderAsset(template, job, `${ASSET_SRC}/${dir.name}/${file}`);
        out[path] = file.endsWith('.svg') ? keepProvenance(content, current) : content;
      }
    }
  }
  // Every SVG and JSON under assets/ must come from a template, or a color change would miss it.
  for (const dir of readdirSync(join(root, 'assets'), { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const file of readdirSync(join(root, 'assets', dir.name), { recursive: true })) {
      const path = `assets/${dir.name}/${file}`;
      if (/\.(svg|json)$/.test(file) && !out[path])
        throw new Error(`${path} has no template in ${ASSET_SRC}/. Move it there with {token} placeholders.`);
    }
  }
  return out;
}

// The PNGs are rendered from SVGs by npm run pngs, which needs rsvg-convert, so the build does not remake them.
// assets-src/png-colors.json records the colors they were rendered with; if one of those moves, the build says so.
// The colors are every token the PNGs' templates use, per signature hue (teal is the top-level set, each other
// hue its own folder), so a new color in a template or a new hue is caught too.
function pngColors(theme) {
  return Object.fromEntries(
    color.signatures.map((sig, i) => {
      const sources = [...new Set((i ? HUE_PNGS : PNGS).map((p) => `${ASSET_SRC}/Favicons/${p.svg}`))];
      const names = new Set();
      for (const src of sources)
        for (const [, name] of includes(read(src), src).matchAll(/\{([a-z][a-z0-9-]*)(?:@[a-z]+)?\}/g))
          names.add(sig.tokens[name] ? ref(sig.tokens[name]) : name);
      return [sig.id, Object.fromEntries([...names].sort().map((name) => [name, resolve(name, theme)]))];
    }),
  );
}

function stalePngs() {
  const stamp = JSON.parse(read(`${ASSET_SRC}/png-colors.json`));
  const now = pngColors(stamp.theme);
  const moved = [];
  for (const hue of new Set([...Object.keys(stamp.colors), ...Object.keys(now)])) {
    const was = stamp.colors[hue] ?? {};
    const is = now[hue] ?? {};
    for (const name of new Set([...Object.keys(was), ...Object.keys(is)]))
      if (was[name] !== is[name])
        moved.push(`${hue}: ${name} (${stamp.theme}) ${was[name] ?? 'not recorded'} -> ${is[name] ?? 'no longer used'}`);
  }
  if (process.argv.includes('--pngs-rendered')) {
    if (moved.length) {
      writeFileSync(join(root, `${ASSET_SRC}/png-colors.json`), `${JSON.stringify({ ...stamp, colors: now }, null, 2)}\n`);
      console.log(`wrote ${ASSET_SRC}/png-colors.json`);
    }
    return [];
  }
  return moved;
}


// The shape data the Astro components draw from: the mark, logotype, icons and skyline that
// bundle.js carries as `var D`, plus the site-name glyphs (`var GLYPHS`, a JS literal).
function shapesJson() {
  const js = read('components/bundle.js');
  const d = /^\s*var D = (\{.*\});$/m.exec(js)?.[1];
  const glyphs = /^\s*var GLYPHS = (\{[\s\S]*?\n\s*\});$/m.exec(js)?.[1];
  if (!d || !glyphs) throw new Error('Could not find var D or var GLYPHS in components/bundle.js');
  return `${JSON.stringify({ ...JSON.parse(d), glyphs: runInNewContext(`(${glyphs})`) })}\n`;
}

validate();
const css = tokensCss();
const outputs = {
  'tokens.css': css,
  'tokens.mjs': tokensMjs(),
  'tokens.d.mts': tokensDts(),
  'components/bridgewater.css': `${css}\n${read('components/bundle.css')}`,
  'README.md': readmeTable(read('README.md')),
  'astro/shapes.json': shapesJson(),
  ...assets(),
};

const check = process.argv.includes('--check');
const stale = [];
for (const [path, content] of Object.entries(outputs)) {
  const current = existsSync(join(root, path)) ? read(path) : null;
  if (current === content) continue;
  if (check) stale.push(path);
  else {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
    console.log(`wrote ${path}`);
  }
}
const pngs = stalePngs();
if (stale.length) console.error(`Out of date with tokens.json: ${stale.join(', ')}\nRun npm run build and commit the result.`);
if (pngs.length) {
  console.error(
    `The PNGs in assets/Favicons were drawn with colors that have since changed: ${pngs.join(', ')}.\n` +
      'Re-render them with npm run pngs (see assets-src/README.md) and commit the result.',
  );
}
if (stale.length || pngs.length) process.exit(1);
if (check) console.log('All outputs match tokens.json.');
