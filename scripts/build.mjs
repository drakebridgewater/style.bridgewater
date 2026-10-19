#!/usr/bin/env node
// Builds every color output from tokens.json, the one source of truth.
//   node scripts/build.mjs                  write the outputs
//   node scripts/build.mjs --check          exit 1 if any output is out of date (CI)
//   node scripts/build.mjs --pngs-rendered  record that the PNGs were re-rendered with today's colors
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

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

function themeVars(theme, indent) {
  return color.tokens
    .map((t) => {
      const v = typeof t.value === 'object' ? t.value[theme] : t.value;
      return `${indent}--${t.name}: ${cssValue(v)};`;
    })
    .join('\n');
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
  if (dir === 'Favicons') {
    if (file !== 'favicon.svg') return [{ out: path, theme: dark }];
    return color.signatures.map((s, i) => ({ out: i ? withSuffix(path, `-${s.id}`) : path, theme: dark, sig: s }));
  }
  throw new Error(`${ASSET_SRC}/${dir} has no rule in assetJobs`);
}

function renderAsset(template, { theme, sig }, where) {
  return template.replace(/\{([a-z][a-z0-9-]*)(?:@([a-z]+))?\}/g, (_, name, pinned) => {
    const th = pinned ?? theme;
    if (!themes.includes(th)) throw new Error(`${where}: unknown theme in {${name}@${pinned}}`);
    return resolve(sig && sig.tokens[name] ? ref(sig.tokens[name]) : name, th);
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
    for (const file of readdirSync(join(root, 'assets', dir.name))) {
      const path = `assets/${dir.name}/${file}`;
      if (/\.(svg|json)$/.test(file) && !out[path])
        throw new Error(`${path} has no template in ${ASSET_SRC}/. Move it there with {token} placeholders.`);
    }
  }
  return out;
}

// The PNGs are drawn by hand from the SVGs (see assets-src/README.md), so the build cannot remake them.
// assets-src/png-colors.json records the colors they were drawn with; if a token moves, the build says so.
function stalePngs() {
  const stamp = JSON.parse(read(`${ASSET_SRC}/png-colors.json`));
  const now = Object.fromEntries(Object.keys(stamp.colors).map((name) => [name, resolve(name, stamp.theme)]));
  const moved = Object.keys(now).filter((name) => now[name] !== stamp.colors[name]);
  if (process.argv.includes('--pngs-rendered') && moved.length) {
    writeFileSync(join(root, `${ASSET_SRC}/png-colors.json`), `${JSON.stringify({ ...stamp, colors: now }, null, 2)}\n`);
    console.log(`wrote ${ASSET_SRC}/png-colors.json`);
    return [];
  }
  return moved.map((name) => `${name} (${stamp.theme}) ${stamp.colors[name]} -> ${now[name]}`);
}

validate();
const css = tokensCss();
const outputs = {
  'tokens.css': css,
  'tokens.mjs': tokensMjs(),
  'tokens.d.mts': tokensDts(),
  'components/bridgewater.css': `${css}\n${read('components/bundle.css')}`,
  'README.md': readmeTable(read('README.md')),
  ...assets(),
};

const check = process.argv.includes('--check');
const stale = [];
for (const [path, content] of Object.entries(outputs)) {
  const current = existsSync(join(root, path)) ? read(path) : null;
  if (current === content) continue;
  if (check) stale.push(path);
  else {
    writeFileSync(join(root, path), content);
    console.log(`wrote ${path}`);
  }
}
const pngs = stalePngs();
if (stale.length) console.error(`Out of date with tokens.json: ${stale.join(', ')}\nRun npm run build and commit the result.`);
if (pngs.length) {
  console.error(
    `The PNGs in assets/Favicons were drawn with colors that have since changed: ${pngs.join(', ')}.\n` +
      'Re-render them (see assets-src/README.md), then run npm run build -- --pngs-rendered.',
  );
}
if (stale.length || pngs.length) process.exit(1);
if (check) console.log('All outputs match tokens.json.');
