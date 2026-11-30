# Keeping apps on the style

Every self-hosted app keeps a copy of the style in its own repo, committed, so its Docker build never fetches anything (this repo is private and build images have no git or credentials). Two scripts here keep those copies current. Apps don't carry their own copy of either script.

- `scripts/sync.mjs` copies one release into one app, as the app's `bridgewater.json` says.
- `scripts/apps.mjs` lists every app beside this repo with the release it has, and updates them all in one go.

Both take files from a release tag (`vX.Y.Z`), never from this checkout's working tree, so unreleased work on `main` never reaches an app.

## In an app: bridgewater.json

Put a `bridgewater.json` at the app's repo root:

```json
{
  "version": "^2",
  "sig": "green",
  "styles": "site/src/styles/bridgewater",
  "icons": "site/public",
  "include": ["bridgewater.css", "fonts", "tokens.json", "shapes.json"],
  "manifest": { "name": "Family hub", "short_name": "Family", "start_url": "/" },
  "build": "cd site && npm run build"
}
```

| Field | Meaning |
|---|---|
| `version` | The releases the app takes: `^2` (any 2.x, the usual), `~2.1` (2.1.x), `2.1.0` (exactly that one) or `latest`. A new major is never taken until you change this. |
| `sig` | The app's signature hue: `teal`, `green`, `purple`, `amber`, `orange` or `pink`. It picks the favicon and icon set. Set the same hue in the page (`data-sig` or `init({ sig })`). |
| `styles` | The folder the stylesheet, fonts and `VERSION` go in. The sync owns it: it empties the folder each run, so keep nothing else there. |
| `include` | What goes in `styles`. Default `["bridgewater.css", "fonts"]`. Also: `bundle.js`, `index.d.ts`, `plain.css`, `theme.js` (2.1+), `tokens.css`, `tokens.json`, `tokens.mjs`, and `shapes.json` (the mark, logotype, icon, skyline and site-name geometry, for apps that draw the components on the server). |
| `icons` | Optional. The folder the favicons, app icons and `og-image.png` go in (the site root, usually `public`), in the app's hue. |
| `manifest` | Optional. Fields written over the style's `site.webmanifest` into `icons`. Leave it out to keep a hand-written manifest. |
| `build` | Optional. The command that proves the app still builds, run by `apps.mjs --bump` from the repo root. |

Then add a script to the app's `package.json`, with the path to your checkout of this repo:

```json
"sync-brand": "node ../bridgewater-brand/scripts/sync.mjs"
```

`npm run sync-brand` finds the nearest `bridgewater.json` at or above the current folder, fetches tags, takes the newest release in `version`, and writes `VERSION` in `styles`: `style.bridgewater 2.1.0 (v2.1.0)`. Commit the result. `--dry-run` lists what it would write; `--version 2.0.1` takes another release once; `--app <dir>` points at an app from anywhere.

## Updating every app

From this repo, after a release:

```bash
node scripts/apps.mjs
```

lists each app beside this checkout (`--root <dir>` to look elsewhere), its hue and range, the release it has and the newest it can take:

```
  app                     sig    range  has    can take  state
  family-hub              green  ^2     2.0.0  2.1.0     update
  on-track                teal   ^2     2.1.0  2.1.0     current
  learn                   purple ^1     1.1.0+ 1.1.0     update; v2.1.0 needs "version": "^2"
  timeoff                                                not migrated
```

`has` ends in `+` when the app was synced from an untagged commit. `not migrated` means the app still runs a copied sync script: give it a `bridgewater.json` and delete the old script.

```bash
node scripts/apps.mjs --bump            # every app with an update
node scripts/apps.mjs --bump --pr       # ... and push the branch and open a pull request
node scripts/apps.mjs --bump family-hub # just these apps
```

For each app with an update, `--bump` checks the app has no uncommitted changes, branches `brand-vX.Y.Z` from its default branch, syncs, runs `build`, and commits. Then it goes back to the branch you were on. With `--pr` it pushes the branch and opens a pull request whose description carries the CHANGELOG entries between the two releases. A failed build leaves that app on the bump branch so you can look, and nothing is pushed. A bump branch that already exists is never reset; the table shows it as waiting.

A new major version needs code changes in each app, so `--bump` never moves an app across one. The table says which apps a new major is waiting on; read its CHANGELOG entry, change `version` in that app's `bridgewater.json`, fix the app, and run `npm run sync-brand` there.

## The release flow

1. Merge the change here, with a line under "Unreleased" in `CHANGELOG.md`.
2. `npm version minor` (or `patch`, `major`; see [Releasing](README.md#releasing)), rename "Unreleased" to the version, and `git push --follow-tags`.
3. `node scripts/apps.mjs --bump --pr`, then review and merge one pull request per app.
