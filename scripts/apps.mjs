#!/usr/bin/env node
// Every app that uses the style, the release each one has, and a one-command update for all of them.
//   node scripts/apps.mjs                        list the apps beside this repo and what each could take
//   node scripts/apps.mjs --bump [app ...]       sync each app with an update onto a branch, build it, commit
//   node scripts/apps.mjs --bump --pr [app ...]  ... then push the branch and open a pull request
//   --root <dir>  where to look for apps (default: the folder this repo's checkout sits in)
// An app is a folder holding a bridgewater.json (see SYNC.md). Apps still on a copied sync script are
// listed as not migrated. --bump never moves an app to a new major version: that needs code changes,
// so it says so and you change "version" in that app's bridgewater.json yourself.
import { execFileSync, execSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BRAND, CONFIG, compare, format, installed, newest, readConfig, releases, sync } from './sync.mjs';

const OLD_SCRIPTS = ['scripts/sync-style.mjs', 'site/scripts/sync-style.mjs', 'scripts/sync-brand.sh'];

// The folder holding this repo's main checkout, also when this runs from a git worktree.
function defaultRoot() {
  try {
    const common = execFileSync('git', ['-C', BRAND, 'rev-parse', '--path-format=absolute', '--git-common-dir'], { encoding: 'utf8' }).trim();
    return dirname(dirname(common));
  } catch {
    return dirname(BRAND);
  }
}

export function findApps(root) {
  const apps = [];
  for (const name of readdirSync(root, { withFileTypes: true })) {
    if (!name.isDirectory() || name.name.startsWith('.')) continue;
    const dir = join(root, name.name);
    if (resolve(dir) === resolve(BRAND) || existsSync(join(dir, 'tokens.json')) && existsSync(join(dir, 'assets-src'))) continue;
    if (existsSync(join(dir, CONFIG))) apps.push({ dir, migrated: true });
    else if (OLD_SCRIPTS.some((s) => existsSync(join(dir, s)))) apps.push({ dir, migrated: false });
  }
  return apps.sort((a, b) => a.dir.localeCompare(b.dir));
}

// One app's state: what it has, the newest release its range allows, and any newer major.
export function status(app, all) {
  if (!app.migrated) return { ...app, name: basename(app.dir), state: 'not migrated' };
  let config;
  try {
    config = readConfig(app.dir);
  } catch (e) {
    return { ...app, name: basename(app.dir), state: 'bad config', note: e.message };
  }
  const have = installed(app.dir, config);
  const target = newest(config.version, all);
  const top = all[0];
  const major = top && target && top.version[0] > target.version[0] ? top : null;
  let state;
  if (!target) state = 'no release matches';
  else if (!have) state = 'never synced';
  else if (compare(target.version, have.version) > 0 || !have.exact) state = 'update';
  else state = 'current';
  // A bump branch for the target that hasn't been merged yet.
  if (state === 'update') {
    try {
      if (g(app.dir, 'branch', '--list', `brand-${target.tag}`)) state = `update waiting on branch brand-${target.tag}`;
    } catch {}
  }
  return { ...app, name: basename(app.dir), config, have, target, major, state };
}

// The CHANGELOG sections after `from` up to and including `to`, read from the `to` release.
export function changes(from, to) {
  let log;
  try {
    log = execFileSync('git', ['-C', BRAND, 'show', `${to.tag}:CHANGELOG.md`], { encoding: 'utf8' });
  } catch {
    return '';
  }
  const out = [];
  for (const part of log.split(/^(?=## )/m)) {
    const v = /^## (\d+\.\d+\.\d+)/.exec(part)?.[1]?.split('.').map(Number);
    if (v && compare(v, to.version) <= 0 && (!from || compare(v, from) > 0)) out.push(part.trim());
  }
  return out.join('\n\n');
}

const sh = (dir, cmd) => execSync(cmd, { cwd: dir, stdio: 'inherit', shell: '/bin/sh' });
const g = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

function bump(s, { pr }) {
  const { dir, name, config, have, target } = s;
  if (!existsSync(join(dir, '.git'))) throw new Error('not a git repository');
  if (g(dir, 'status', '--porcelain', '--untracked-files=no')) throw new Error('has uncommitted changes; commit or set them aside first');
  const start = g(dir, 'rev-parse', '--abbrev-ref', 'HEAD');
  // Branch from the app's default branch (the local one, which may be ahead of origin).
  let base = start;
  try {
    base = g(dir, 'symbolic-ref', '--short', 'refs/remotes/origin/HEAD').replace(/^origin\//, '');
  } catch {
    if (g(dir, 'branch', '--list', 'main')) base = 'main';
  }
  const branch = `brand-${target.tag}`;
  // An earlier bump to this release is waiting to be merged: never reset it.
  if (g(dir, 'branch', '--list', branch)) return `skipped: branch ${branch} already exists (merge or delete it)`;
  g(dir, 'checkout', '-q', '-b', branch, base);
  try {
    const result = sync(dir, { quiet: true });
    if (config.build) {
      console.log(`  building: ${config.build}`);
      sh(dir, config.build);
    }
    const paths = [config.styles, ...(config.icons ? [config.icons] : [])];
    g(dir, 'add', '-A', '--', ...paths);
    if (!g(dir, 'status', '--porcelain', '--untracked-files=no', '--', ...paths)) {
      g(dir, 'checkout', '-q', start);
      g(dir, 'branch', '-q', '-D', branch);
      return `${target.tag} changes nothing here`;
    }
    const notes = changes(have?.version, target);
    const msg = `Sync brand ${result.tag}\n\nstyle.bridgewater ${have ? format(have.version) : 'none'} -> ${format(target.version)}, from ${CONFIG} (${config.sig}, ${config.version}).\n`;
    g(dir, 'commit', '-q', '-m', msg);
    let link = '';
    if (pr) {
      if (!g(dir, 'remote')) link = ' (no remote: committed locally, not pushed)';
      else {
        g(dir, 'push', '-q', '-u', 'origin', branch);
        const body = `Updates the style from ${have ? format(have.version) : 'nothing'} to **${format(target.version)}** (${CONFIG}: \`${config.version}\`, ${config.sig}).\n\n` +
          `Made by \`bridgewater-brand/scripts/apps.mjs --bump --pr\`${config.build ? `; \`${config.build}\` passed` : ''}.\n\n## What changed in the style\n\n${notes || '(no CHANGELOG entries)'}\n`;
        link = ' ' + execFileSync('gh', ['pr', 'create', '--base', base, '--head', branch, '--title', `Sync brand ${result.tag}`, '--body-file', '-'], { cwd: dir, input: body, encoding: 'utf8' }).trim();
      }
    }
    g(dir, 'checkout', '-q', start);
    return `committed on ${branch}${link}`;
  } catch (e) {
    // Leave the branch checked out so the failure can be looked at; nothing was pushed.
    throw new Error(`${e.message.split('\n')[0]} (left on branch ${branch} in ${name})`);
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const rootAt = args.indexOf('--root');
  const root = rootAt === -1 ? defaultRoot() : resolve(args[rootAt + 1]);
  const names = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--root');
  const all = releases();
  if (!all.length) {
    console.error('This checkout has no release tags.');
    process.exit(1);
  }
  const list = findApps(root).map((a) => status(a, all)).filter((s) => !names.length || names.includes(s.name));

  console.log(`Newest release: ${all[0].tag}. Apps in ${root}:\n`);
  const rows = list.map((s) => [
    s.name,
    s.config?.sig ?? '',
    s.config?.version ?? '',
    s.have ? format(s.have.version) + (s.have.exact ? '' : '+') : '',
    s.target ? format(s.target.version) : '',
    s.state + (s.major ? `; ${s.major.tag} needs "version": "^${s.major.version[0]}"` : ''),
  ]);
  const head = ['app', 'sig', 'range', 'has', 'can take', 'state'];
  const w = head.map((h, i) => Math.max(h.length, ...rows.map((r) => r[i].length)));
  for (const r of [head, ...rows]) console.log('  ' + r.map((c, i) => c.padEnd(w[i])).join('  ').trimEnd());
  for (const s of list) if (s.note) console.log(`\n  ${s.name}: ${s.note}`);
  if (list.some((s) => s.state === 'not migrated')) console.log(`\n  Not migrated: still on a copied sync script. Add a ${CONFIG} (see SYNC.md).`);

  if (args.includes('--bump')) {
    const todo = list.filter((s) => s.state === 'update' || s.state === 'never synced');
    console.log(todo.length ? '' : '\nNothing to bump.');
    let failed = 0;
    for (const s of todo) {
      process.stdout.write(`${s.name}: ${s.have ? format(s.have.version) : 'none'} -> ${s.target.tag} ... `);
      try {
        console.log(bump(s, { pr: args.includes('--pr') }));
      } catch (e) {
        failed++;
        console.log(`failed: ${e.message}`);
      }
    }
    process.exit(failed ? 1 : 0);
  }
}
