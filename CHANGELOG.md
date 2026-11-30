# Changelog

Each release, newest first. Color changes name the token and the old and new value.

## Unreleased

- `scripts/sync.mjs` and `scripts/apps.mjs` keep apps on the style ([SYNC.md](SYNC.md)). An app describes what it takes in a `bridgewater.json` (version range, hue, folders, extras, manifest fields, build command) instead of carrying its own copied sync script; `sync.mjs` copies the newest matching release tag into it, never the working tree, and writes `VERSION`. `apps.mjs` lists every app beside this repo with the release it has, and `--bump [--pr]` syncs, builds, commits and opens a pull request in each one that can take an update. A new major is never taken without changing the app's range.
- Plain classes for hand-written pages, in an opt-in `plain.css` (`@drakebridgewater/style/plain.css`, load it after `bridgewater.css`; see `components/Plain`): `.kv`, `.dot.ok|warn|err`, `.keyrow` / `.step` / `.sq.full|line|mid` with `.h-green|amber`, `.panel` and `.panel.alert`, `.steps`, `.field`, `.btn` and `.btn.quiet`, `.actions`, `.seg` and `.bk`, `.notes`, `.theme-toggle`, the role colors `.public`, `.private`, `.num`, `.warn`, `.err`, and the type helpers `.title`, `.lede`, `.soft`, `.muted`, `.mono`, `.stack`.
- `theme.js` (`@drakebridgewater/style/theme.js`): the light/dark switch for pages without `bundle.js`. It wires every `button.theme-toggle` and shares the saved choice with `bundle.js`.
- New components, each a `bw-` class usable by hand as well as through `Bridgewater.*`, with short names in `plain.css`: `Banner`, `Notice` and `toast()`, `Notifications`, `State` (empty, loading, error), `Tooltip`, `Meter`, `DataTable`, `History`, `Time` and `ago()`, `Badge`, `Avatar` and `Avatars`, `Tabs`, `Breadcrumbs`, `Switch`, `CopyField` and `SkipLink`.
- `Header` starts with a skip link (`skip: false` leaves it out) and takes `notifications` for a bell in the bar.
- New icons: `bell`, `info`, `gear`, `restart`.
- `bridgewater.css` only adds `bw-` names, so an update never restyles an app's own classes such as `.toast` or `.panel`.
- New color token `err` (`#ad3a17` light, `#ff7448` dark): a deeper orange, close to red, for `.err` and `.dot.err`.

## 2.0.1

- `Header`'s default `Sign in` goes to `https://authelia.bridgewater.digital/?rd=` and the current page. 2.0.0 sent it to `auth.bridgewater.digital`, which has no router and returned 404. Apps that pass `signIn` are unaffected.
- `package.json` and the generated token headers now carry the release version; they still said 1.1.0 in 2.0.0.

## 2.0.0

- `Header` draws the site's name above the wordmark on every subdomain: `social.` over `bridgewater.digital`, in the logotype's monoline letters, ending in a solder point whose trace runs over the name and comes down into the wordmark's junction. The name links to the top of the app and the wordmark to the family hub. `site: false` leaves it out. `Wordmark` takes `site` and `siteHref` to draw the same lockup.
- `Header` always shows `Sign in` when there is no `account`. Without `signIn` it goes to `https://auth.bridgewater.digital/?rd=` and the current page.
- The components can be imported as an ES module with types: `import { Header } from '@drakebridgewater/style'`. `bundle.js` still works as a script tag and sets `window.Bridgewater`.
- `Prompt` (and `Header`) read the prompt line off the URL: after the `@` is the subdomain (`foobar.bridgewater.digital` → `foobar`; the root shows `www`; other hosts such as `localhost` show in full), and after the `:` is the URL path from `~`, each segment linking to its own URL. **Breaking:** the `app`, `host` and `path` props are gone. To show a name in place of an id, pass `labels: { '/rooms/3f9a': 'monstera' }`; the segments and their links always follow the URL. `url` describes a URL other than `location.href`, for previews and server rendering.

## 1.1.0

- Every theme block in `tokens.css` and `components/bridgewater.css` declares `color-scheme` as well as its tokens (`light` on `:root`, `dark` on `:root[data-theme="dark"]` and inside the `prefers-color-scheme` block), so the surfaces the browser paints itself (dialog and form-control defaults, scrollbars, `::selection`, autofill) follow the theme. A dark page no longer gets a white `dialog` or light scrollbars underneath dark tokens.
- Every SVG in `assets/` (logos, favicons, icons, illustrations), `site.webmanifest.json` and the asset READMEs are generated from templates in `assets-src/` that name tokens, so a color change in `tokens.json` reaches them on `npm run build`, and `npm run check` fails if they drift.
- New illustration shades in `tokens.json`: `quiet` (`#b8cacd` light, `#28474c` dark) and `quiet-strong` (`#8aa3a6`, `#3e6268`), the far ridge and circuit tile greys that were hardcoded. They are not CSS variables.
- The PNG favicons and icons are checked against `assets-src/png-colors.json`: the build fails when a color they were drawn with changes, until they are re-rendered. `npm run pngs` re-renders all eight from SVG templates (`app-icon.svg`, `app-icon-maskable.svg`, `apple-touch-icon.svg`, `og-image.svg`, `favicon.svg`) and records their colors. Templates can inline another with `{include:Folder/file.svg}`.
- Per-hue PNGs: `assets/Favicons/<hue>/` (`green`, `purple`, `amber`, `orange`, `pink`) holds `favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `og-image.png` in that signature, plus the SVGs they are drawn from, so a non-teal site copies its folder instead of recoloring the teal set. `npm run pngs` renders them; `png-colors.json` now records colors per hue and `npm run check` guards each set.
- The logo, illustration and favicon templates draw with `{sig}` and `{sig-bright}` instead of `{teal}` and `{teal-bright}`; the teal outputs are unchanged.

## 1.0.0

- First versioned release. `tokens.json` is the single source of truth for color; `tokens.css`, `tokens.mjs`, `components/bridgewater.css` and the README color table are generated from it.
- Signature mappings (`data-sig`) moved from `bundle.css` into `tokens.json` and `tokens.css`.
- Installable from GitHub as `@drakebridgewater/style`.
