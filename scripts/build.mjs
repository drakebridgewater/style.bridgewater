#!/usr/bin/env node
// Builds every color output from tokens.json, the one source of truth.
//   node scripts/build.mjs          write the outputs
//   node scripts/build.mjs --check  exit 1 if any output is out of date (CI)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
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
const byName = Object.fromEntries(color.tokens.map((t) => [t.name, t]));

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
  for (const t of color.tokens) {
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
    end,
  ].join('\n');
  return readme.slice(0, a) + table + readme.slice(b + end.length);
}

validate();
const css = tokensCss();
const outputs = {
  'tokens.css': css,
  'tokens.mjs': tokensMjs(),
  'tokens.d.mts': tokensDts(),
  'components/bridgewater.css': `${css}\n${read('components/bundle.css')}`,
  'README.md': readmeTable(read('README.md')),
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
if (stale.length) {
  console.error(`Out of date with tokens.json: ${stale.join(', ')}\nRun npm run build and commit the result.`);
  process.exit(1);
}
if (check) console.log('All outputs match tokens.json.');
