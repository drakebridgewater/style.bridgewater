# Plan: move the apps onto the shared components

Goal: every app that uses the bridgewater.digital style gets its look and its common pieces (header, messages, meters, tabs, empty states, toasts) from this repo, and keeps only what is truly its own.

Surveyed 30 Nov 2026, from the local checkouts in `~/Projects`.

## Where things stand

| App | Stack | How the style gets in | Synced from | Uses components through |
|---|---|---|---|---|
| wonderful-world-scores (repo `tabletop-helper`) | static HTML + JS, own server | copied by hand into `public/brand/` | 2.0.0 | `bundle.js`: `Strip`, `Wordmark`, `Prompt`, `ThemeToggle` assembled by hand (not `Header`), `Rows`, `Status`, `Skyline` |
| timeoff | static HTML + JS, own server | copied by hand into `public/brand/` | 2.0.0 | `bundle.js`: `Header`, `Button`, `Field`, `Dialog`, `Panel` |
| shared | static HTML + JS, own server | copied by hand into `public/brand/` | 2.0.0 | `bundle.js`: `Header`, `Button`, `Field`, `Dialog`, `Rows`, `Status`, `Skyline` |
| on-track | Astro | `site/scripts/sync-style.mjs` | 2.0.0 | Astro ports in `src/components/brand/` (Logo, Wordmark, Prompt, Icon, Skyline, ThemeToggle) plus its own `AppLauncher.astro`; `bw-` classes by hand |
| family-hub | Astro | `site/scripts/sync-style.mjs` | 2.0.0 | same Astro ports, its own `AppLauncher.astro` |
| learn | Astro + React | `scripts/sync-style.mjs` (`npm run sync-style`) | a commit before 2.0 (`v1.1.0-2-g5a9108a`) | Astro ports; `Bridgewater.confirm` |

Notes:
- The "1.1.0" in every copied stylesheet's header is the stale `package.json` version of the time, not what was synced. `VERSION` and `bundle.js` show the real one.
- None of the apps install the npm package. The Astro apps' sync script explains why: the style repo is private and the Docker builds have no git or credentials, so the copies are committed.
- The Astro apps do not load `bundle.js`. They render the brand server-side with their own Astro ports, so the JS components are not available to them today.

## Hand-rolled pieces that have a shared equivalent

| App | Its own piece | Shared piece | Notes |
|---|---|---|---|
| wonderful-world-scores | header built from `Strip`, `Wordmark`, `Prompt`, `ThemeToggle` (`.hdr-bar`, `.hdr-right`, `.where`) | `Header` | Gains the skip link, apps launcher and the standard bar. Check its `.appnav` bottom bar still fits under it. |
| | `.toast` (fixed, above the bottom nav) | `toast()` | Needs a bottom offset in the shared toast (gap 3). |
| | `.subnav`, `.ctabs` / `.ctab`, `.secs` | `Tabs` (`.bw-tabs`) | `.subnav` is links with `aria-current`, which `.bw-tabs` supports. `.ctab` is a filter toggle: that is `.seg` territory, not tabs. |
| | `.seg` with `.bw-btn` | `.seg` in `plain.css`, or keep | Its own `.seg` is a button group, not the bracketed mono toggle. Keep it unless the bracket look is wanted. |
| | `.warn`, `.num` | role colors | Swap for `bw-` role colors once they exist, or load `plain.css` after renaming its own. |
| | `.sr` | visually-hidden helper | Gap 1. |
| timeoff | `.toast` (red on error, shown with `[hidden]`) | `toast()` | Errors move from `red` to the `err` role and stay until dismissed. |
| | `.meter`, `.meter__fill`, `.meter__mark` | `Meter` | Its meter has a target mark (allowance used vs planned). Gap 2. |
| | `.empty` | `State` | |
| | `.form-error` | `Notice` (`role: 'err'`) or `Field`'s error | Field errors stay in `Field`; form-level errors become a notice. |
| | `.attn`, `.over` | role colors | |
| | `.sr` | visually-hidden helper | Gap 1. |
| shared | `.toast` | `toast()` | Same as timeoff. |
| | `.saved` (mono "saved" / error state) | `Notice` | |
| | `.upload__bar` | progress bar | Upload progress is not "how full", so it is not `Meter`. Gap 4. |
| | `.empty` | `State` | |
| | `.drop` (drag-and-drop zone) | none | Keep for now; a candidate if a second app needs one. |
| on-track | `ViewTabs.astro` (`nav.tabs > ul > li > a`) | `.bw-tabs` | Move the links up to direct children of `.bw-tabs`, or let `.bw-tabs` accept a list (gap 5). |
| | `AppLauncher.astro` | the `Header` launcher | Duplicated in family-hub. Gap 6. |
| | `.empty`, `.code` | `State`, `CopyField` | |
| | `.visually-hidden` | visually-hidden helper | Gap 1. |
| family-hub | `AppLauncher.astro` | the `Header` launcher | Gap 6. |
| | `.chips-row`, `.popover`, `.empty` | `Badge`, `Tooltip`, `State` | Check what `.popover` holds: a tooltip never holds anything you need. |
| | `.visually-hidden` | visually-hidden helper | Gap 1. |
| learn | `.empty`, `.bw-status` override | `State`, `Status` | Find out why it overrides `.bw-status` before removing it. |
| | `.visually-hidden` | visually-hidden helper | Gap 1. |

## Phase 0: in this repo, before any app changes

Status, 30 Nov 2026: steps 2 to 4 are done on branch `claude/phase-0`. Step 1 (PR #9) and step 5 (the release) are yours.

1. Merge drakebridgewater/style.bridgewater#9 (unprefixed classes move to the opt-in `plain.css`).
2. Fill the gaps the survey found, so no app keeps a one-off:
   1. **Visually-hidden helper.** Five apps define `.sr` or `.visually-hidden`. Add `.bw-visually-hidden`.
   2. **Meter target mark.** `Meter({ mark })` draws an ink tick at a value (timeoff's planned allowance).
   3. **Toast offset.** A `--bw-toast-offset` custom property, so apps with a bottom bar (wonderful-world-scores) lift toasts above it.
   4. **Progress bar.** Upload or task progress in `sig-bright`, not "how full": a `Progress` component, or `Meter` with `kind: 'progress'`.
   5. **Tabs as a list.** Let `.bw-tabs` hold `ul > li > a` as well as direct links, so link tabs can stay a list.
   6. **Astro components.** Ship them from this repo (decision A, decided). See "Astro components" below.
3. Add `bw-` role-color classes (`.bw-public`, `.bw-private`, `.bw-warn`, `.bw-err`, and purple counts; today's `.bw-num` only sets tabular figures) so apps can drop `.attn`, `.over`, `.warn` without loading `plain.css`.
4. Fix the README install line (`semver:^1` should be `^2`).
5. Release 2.1.0: `npm version minor && git push --follow-tags`, with the changelog's Unreleased section as its notes.

## Phase 1: every app onto 2.1.0, with nothing visible changing

Because `bridgewater.css` only adds `bw-` names, updating changes nothing on screen except the 2.0 to 2.1 additions (the skip link and new icons). Do all six before swapping any piece.

1. **Give the static apps a sync script.** Port `sync-style.mjs` to wonderful-world-scores, timeoff and shared: it copies `bridgewater.css`, `bundle.js`, `fonts/` and `tokens.json` into `public/brand/`, writes `VERSION`, and copies that app's favicons. No more hand copies.
2. **Teach all six scripts about the new files.** Copy `theme.js` and `plain.css` only where an app opts in (none needs them yet).
3. **Sync each app from the v2.1.0 tag**, commit, deploy. Per app, check:
   - The header renders and the skip link appears on Tab (static apps using `Header`: timeoff, shared).
   - The prompt line reads the subdomain and path off the URL (2.0 behavior).
   - Sign in goes to `authelia.bridgewater.digital` (2.0.1 fix).
   - learn only: it jumps from before 2.0, so read the 2.0.0 changelog entry first. It uses no removed `Prompt` props.
4. Suggested order, smallest risk first: shared, timeoff, wonderful-world-scores, then learn, family-hub, on-track.

## Phase 2: swap hand-rolled pieces for shared ones, one per change

One piece per commit or PR, so each is easy to review and to roll back. For each swap: change the markup or call to the shared piece, delete the app's own CSS for it, check it in the browser in light and dark.

1. **Toasts** in timeoff, shared and wonderful-world-scores: `Bridgewater.toast()`. Removes three near-identical copies. (Needs gap 3 for wonderful-world-scores.)
2. **Empty states** in all six: `State`, or the `.bw-state` markup in Astro.
3. **Visually-hidden** in five apps: `.bw-visually-hidden`.
4. **Meters and progress**: timeoff's meter (gap 2), shared's upload bar (gap 4).
5. **Tabs**: on-track's `ViewTabs`, wonderful-world-scores' `.subnav`.
6. **Header** in wonderful-world-scores: replace the hand-assembled header with `Header`.
7. **Status and save feedback**: shared's `.saved`, timeoff's `.form-error`, role colors for `.attn`, `.over`, `.warn`.
8. **Astro launcher and brand ports**: once decision A is made, replace the per-app copies.

## Phase 3: keep them together

- Re-run each app's sync script on every brand release. Drift between apps is what made this plan necessary.
- When a second app needs a piece only one app has (a drop zone, a stepper, a bottom app bar), build it here first and adopt it in both.

## Astro components

The three Astro apps each keep their own copies of the brand components. Prompt, Logo, Icon, ThemeToggle and Skyline are byte-for-byte the same in on-track, family-hub and learn; Wordmark differs only in family-hub. on-track and family-hub also each keep a 140-line `AppLauncher.astro`, and each Base layout writes the header markup and its dropdown script by hand.

**What ships.** An `astro/` folder in this repo, versioned and released with everything else:
- The brand: `Header` (with nav, account, apps launcher, notifications bell and skip link), `Wordmark`, `Mark`, `Prompt`, `Icon`, `Skyline`, `ThemeToggle`, `AppLauncher`.
- The sixteen: `Banner`, `Notice`, `Notifications`, `State`, `Tooltip`, `Meter`, `DataTable`, `History`, `Time`, `Badge`, `Avatar`, `Avatars`, `Tabs`, `Breadcrumbs`, `Switch`, `CopyField`, `SkipLink`. Plus `Button`, `Field`, `Panel`, `Status`, `Count` and `Rows`, which the apps write by hand as `bw-` markup today.
- `shapes.json` (mark, logotype, icons, skyline and site-name glyphs), generated by `npm run build` from the same data as `bundle.js`, so the apps stop parsing `bundle.js` for it and `npm run check` catches drift.
- Behavior in each component's own `<script>` (Astro bundles each once per page) rather than a separate `enhance.js`, and `toast()` in `toast.ts` for client scripts. The Astro components render the same `bw-` markup and data attributes as `bundle.js`, so one stylesheet serves both.

**Props** mirror the JS components' types in `components/index.d.ts`, with one difference: `Header` and `Prompt` take the page's public `url`, since behind the proxy `Astro.url` has the container's host (as the apps' ports already do).

**How apps get it.** The sync script copies `astro/` into `src/components/bridgewater/`. Each app then deletes `src/components/brand/` and `AppLauncher.astro`, imports from `src/components/bridgewater/`, and replaces the hand-written header in its Base layout with `<Header>`.

**Keeping it honest.** `test/astro` renders each Astro component next to its `bundle.js` twin and compares the markup, so the two never drift apart.

**Order.**
1. Port the six brand components from the apps' copies (reconcile family-hub's Wordmark), add `shapes.json` to the build, and `Header` plus `AppLauncher`.
2. Add the sixteen and the basics, each with its behavior in its own script.
3. Move learn first (it is furthest behind and smallest), then family-hub, then on-track.

## Decisions for you

- **A. How Astro apps get components.** Decided 30 Nov 2026: ship Astro components from this repo. See "Astro components".
- **B. Static apps: sync script or npm package.** The npm package needs credentials in their builds; a sync script with committed copies matches the Astro apps. Recommended: sync script.
- **C. wonderful-world-scores' `.seg` and `.ctab`.** Keep its button groups, or move to the bracketed mono `.seg` look.
