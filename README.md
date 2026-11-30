The shared look of every `*.bridgewater.digital` site: color tokens, base styles and components in one stylesheet, a small JS component library for a uniform UI flow, and the logo, favicon, icon and illustration set. Load `tokens.css` and `bundle.css` (together they are the one stylesheet), then `bundle.js`, and build with `Bridgewater.*` components. `DESIGN.md` explains the reasoning behind each rule.

## Content fundamentals

- Write plain statements in sentence case. Address the reader as "you"; on personal pages the owner speaks as "I". No emoji, no exclamation marks, no marketing adjectives.
- The wordmark is always lowercase: `bridgewater.digital`. Site and page names follow how people say them: "Home server", "Plants", "Audiobooks".
- Say the state, then the fact: "nas is down. Last seen 14 minutes ago." Machine facts (hostnames, counts, states, paths, versions) are set in Fira Code: `nas.example.net`, `12 services`, `down`.
- Labels name the thing, not the action: "Display name", not "Enter your display name". Buttons are verbs: "Save", "Restart service".

## Color

Each hue is a role, the same on every site. A color that carries no meaning is `ink` or grey.

`tokens.json` is the one source of truth for color. Every other copy (`tokens.css`, `tokens.mjs`, `components/bridgewater.css`, the table below, and every SVG in `assets/`, made from the templates in `assets-src/`) is generated from it by `npm run build`, and CI fails if they drift. The PNGs in `assets/Favicons` are the one exception: the build flags them when a color they use moves, and `assets-src/README.md` says how to re-render them. To change the scheme, edit `tokens.json`, run `npm run build`, and release a new version (see [Releasing](#releasing)); every app picks it up on its next update.

| Token | Role |
|---|---|
| `ink` | Text and the header rule |
| `comment` | Secondary text and labels |
| `soft` | Secondary prose |
| `teal` | Links, private routes; the Bridgewater signature |
| `green` | Public, OK, selected |
| `purple` | Counts and section numbers |
| `amber-text` | Needs attention (words and dots) |
| `orange` | Down, failed: what the system did |
| `err` | Down, failed, louder: the deeper orange of `.err` and `.dot.err` |
| `red` | Destructive and wrong: Delete, an invalid field; what you did or must fix. Never a signature |
| `pink-text` | pink signature: text, links, prompt path, primary button fill |
| `pink` | pink signature fill and mark: strip, dot (3.8:1, not for light-theme text) |
| `amber` | audible signature: strip and button fill, with `on-bright` text |
| `line` | Hairlines, decorative |

- Set text only in `ink`, `comment`, `soft` or a role color from the text-safe column above. Set fills only from `*-bright`, `amber`, `pink` or `sig-fill`. A `*-bright` color is never text.
- Put text on `page`, `panel` or a `*-tint`; all hold 4.5:1 in both themes. Marks (field borders, focus rings, dots) hold 3:1: borders use `line-strong`.
- Unavailable items turn grey (`panel` ground, `comment` text). Never lower opacity.
- Status always carries a word as well as a color: `public`, `private`, `attention`, `down`.
- Apps use the tokens, never the hex values: `color: var(--teal)`, not `#00748a`. A hex copied into an app does not change when the scheme does.

### Every color token

<!-- colors:start -->
<!-- Generated from tokens.json by scripts/build.mjs. Do not edit; change tokens.json and run npm run build. -->

| Token | Light | Dark | Use |
|---|---|---|---|
| `page` | `#fafcfc` | `#0a1b1e` | Page background. Every text color below is checked on it. Cool white and deep teal-black; never cream, beige or inverted light. |
| `panel` | `#eef4f5` | `#0f2428` | Neutral sunken ground for code blocks and quiet groups. Ink, comment, soft and every role text color hold 4.5:1 on it. |
| `line` | `#e4ebec` | `#1c373c` | Hairlines between rows and sections. Decorative only: never carries meaning, never text. |
| `line-strong` | `#6f8a8d` | `#5f8389` | Field borders, checkbox outlines, secondary button borders. Non-text mark: 3.3:1 or better on page, panel and every tint in both themes. |
| `ink` | `#14282b` | `#e6f0f1` | Body text, headings, the header rule. 14.9:1 on page, 13.8:1 on panel (light); 15.2:1 on page (dark). |
| `comment` | `#576e71` | `#92b0b4` | Secondary text and labels on page, panel and every tint. 5.3:1 on page (light), 7.7:1 (dark). |
| `soft` | `#4e6b6e` | `#a4c0c3` | Secondary prose: longer supporting paragraphs. 5.6:1 on page (light), 9.2:1 (dark). |
| `teal` | `#00748a` | `#38c3dc` | Role: links and private routes. Text-safe on page and every tint (5.3:1 light, 8.4:1 dark). The Bridgewater signature hue. |
| `green` | `#007b52` | `#3fd69b` | Role: public, OK, selected. Text-safe on page and every tint (5.2:1 light, 9.5:1 dark). |
| `purple` | `#5b4be0` | `#a99cff` | Role: counts and section numbers, set in mono. Text-safe on page and every tint (5.8:1 light, 7.5:1 dark). |
| `amber-text` | `#916600` | `#f2b53a` | Role: needs attention. The text-safe amber (5.0:1 on page, 4.6:1 on panel, light; 9.6:1 dark). Use it for words and dots; amber below is for fills. |
| `orange` | `#b64914` | `#ff8d57` | Role: down, failed. Text-safe on page and every tint (5.2:1 light, 7.7:1 dark). |
| `err` | `#ad3a17` | `#ff7448` | Role: down and failed, as the words and dots of the plain classes (.err, .dot.err). A deeper orange, close to red but still on the orange side, so a failure reads louder than orange without taking red's meaning (destructive, what you did). Text-safe on page and every tint (6.0:1 on page, 5.5:1 worst tint, light; 6.6:1 on page, 5.0:1 worst tint, dark). |
| `red` | `#c0282d` | `#ff6b6b` | Role: destructive and wrong. The Delete button, an invalid field, a message that something cannot be undone. It is what you did or must fix; orange stays for what the system did (down, failed). Text-safe on page and every tint (5.7:1 on page, 5.3:1 on panel, 5.2:1 on its tint, light; 6.4:1 dark). Never a signature. |
| `pink` | `#e0457b` | `#ff7fa9` | Signature of pink sites, as a fill and mark: strip, wordmark dot, panel rule. 3.8:1 on the light page, so never light-theme text; use pink-text for words. In dark it passes as text too (7.5:1). |
| `pink-text` | `#c4285f` | `#ff7fa9` | Role: pink signature, the text-safe pink. 5.3:1 on page and 4.95:1 on panel and pink-tint (light); the same as pink in dark (7.5:1). Used for the prompt path, links and the primary button fill on pink sites, with on-fill text (5.5:1 light). |
| `amber` | `#d99a00` | `#f2b53a` | Fill only, for amber-signature sites: strip and primary button, always under ink text (6.3:1 light). 2.4:1 on the light page by design, so it is never text or a thin line; amber words and dots use amber-text (5.0:1). |
| `teal-bright` | `#0087a0` | `#4fd3ea` | Fill and mark only: the strip end, wordmark dot, logo summit. 4.1:1 on the light page, which clears the 3:1 mark rule but is not a text color; text uses teal (5.3:1). |
| `green-bright` | `#00a36c` | `#52e0a8` | Fill and mark only: strip end and wordmark dot on green sites. 3.2:1 on the light page, which clears the 3:1 mark rule but is not a text color; text uses green. |
| `orange-bright` | `#e86a2c` | `#ff9d6c` | Fill and mark only: strip end and wordmark dot on orange sites. 3.1:1 on the light page, which clears the 3:1 mark rule but is not a text color; text uses orange. |
| `teal-tint` | `#ebf4f5` | `#103339` | Panel ground for the one thing that stands apart, in the teal role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it. |
| `green-tint` | `#ebf4f2` | `#113530` | Panel ground for the one thing that stands apart, in the green role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it. |
| `purple-tint` | `#f0f1fa` | `#202d3e` | Panel ground for the one thing that stands apart, in the purple role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it. |
| `amber-tint` | `#f8f6ed` | `#2a3122` | Panel ground for the one thing that stands apart, in the amber role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it. |
| `orange-tint` | `#f6f1ee` | `#2c2b26` | Panel ground for the one thing that stands apart, in the orange role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it. |
| `red-tint` | `#f7eff0` | `#2c2629` | Panel ground for the one thing that stands apart, in the red role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it (worst: amber-text, 4.52 light). |
| `pink-tint` | `#f8f1f4` | `#2c2931` | Panel ground for the one thing that stands apart, in the pink role (6% in light, 14% in dark). Ink, comment, soft and all role text colors hold 4.5:1 on it. |
| `on-fill` | `#ffffff` | `#06161a` | Text on teal, green, purple and orange fills (button labels). 5.3 to 5.9:1 in light; 7.8 to 9.9:1 on the bright dark fills. |
| `on-bright` | `#14282b` | `#06161a` | Text on amber and pink fills (ink in both themes: dark text on light fills, near-black on the dark theme's bright fills). 6.3:1 on amber light; pink light measures 3.9:1, see DESIGN. |
| `sig` | `#00748a` (teal) | `#38c3dc` (teal) | Signature as text: the prompt path, links on a signature site. Aliases the site's role color; override with data-sig on html. |
| `sig-fill` | `#00748a` (teal) | `#38c3dc` (teal) | Signature as a fill that carries text: primary button, letter tile. Pair with on-sig. |
| `sig-bright` | `#0087a0` (teal-bright) | `#4fd3ea` (teal-bright) | Signature as a pure mark: strip end, wordmark dot, summit dot. No text on it. |
| `sig-tint` | `#ebf4f5` (teal-tint) | `#103339` (teal-tint) | Signature panel ground. |
| `on-sig` | `#ffffff` (on-fill) | `#06161a` (on-fill) | Text on sig-fill. |

Signatures, set with `data-sig` on `html` or `Bridgewater.init({ sig })`:

| `data-sig` | `sig` | `sig-fill` | `sig-bright` | `sig-tint` | `on-sig` | Site |
|---|---|---|---|---|---|---|
| `teal` | `teal` | `teal` | `teal-bright` | `teal-tint` | `on-fill` | bridgewater.digital, the root site. The default. |
| `green` | `green` | `green` | `green-bright` | `green-tint` | `on-fill` | Green sites. |
| `purple` | `purple` | `purple` | `purple` | `purple-tint` | `on-fill` | Purple sites. Purple has no bright strength, so its mark is purple itself. |
| `amber` | `amber-text` | `amber` | `amber` | `amber-tint` | `on-bright` | audible. Amber fills carry on-bright text; amber words use amber-text. |
| `orange` | `orange` | `orange` | `orange-bright` | `orange-tint` | `on-fill` | Orange sites. |
| `pink` | `pink-text` | `pink-text` | `pink` | `pink-tint` | `on-fill` | Pink sites. Words and the button use pink-text; the strip and dot stay pink. |

Illustration shades, for the static files in `assets/` only (not CSS variables):

| Shade | Light | Dark | Use |
|---|---|---|---|
| `quiet` | `#b8cacd` | `#28474c` | Illustration only, never UI: the far ridge of the Hood skyline and the circuit tile traces. Quieter than line-strong; not a CSS variable. |
| `quiet-strong` | `#8aa3a6` | `#3e6268` | Illustration only, never UI: the vias of the circuit tile, between quiet and line-strong. Not a CSS variable. |
<!-- colors:end -->

## Type

- Words in Fira Sans, machine facts in Fira Code. Set type with the `--type-*` tokens (`font: var(--type-body)`), never raw sizes: `display`, `h1`, `h2`, `h3`, `body`, `body-strong`, `small`, `label`, `mono`, `mono-small`, `prompt`. Hostnames, counts, states, labels inside rows, and the prompt are `mono`. Never set a paragraph in mono. Mono text has Fira Code's ligatures turned off, so `www` and `->` read as typed. Numbers in sans tables are tabular (`.bw-num` elsewhere).
- Use `display` (`.bw-display`) once per page, `h1`, `h2`, `h3` for structure, `body` for prose (measure `68ch`), `small` for helper text, `label` for field labels and buttons.
- Labels are sentence case. No uppercase, no letter-spacing. No serif, no Inter, Roboto, Arial or Geist.
- Section numbers (`01`, `02`) are `mono` in `purple`, set before the `h2`.

## Layout and surfaces

- Group with hairlines (`hairline` in `line`) and space (`space-5`, `space-6`). A row list is a column of rows separated by hairlines, not a column of cards.
- A panel (`Panel`) is for the one thing that stands apart on a page: tinted ground, a `rule`-weight top rule in its role color, `radius-md`. One per view.
- A dialog (`Dialog`) is for a decision that has to be made before going on: `page` ground, `line-strong` hairline, `radius-md`, actions bottom right with the verb last. Ask before destroying anything with `Bridgewater.confirm()`; the confirm button repeats the verb ("Delete backup"), never "OK".
- Radii are `radius-sm` for controls and tiles, `radius-md` for panels. No pill buttons, no drop shadows, no gradients except the signature strip.
- Page max width is `page-max`; gutter `space-4` on phones, `space-6` on desktop.
- Every page uses one of five layouts: home, list, detail, settings or focus (`components/Layouts`). Breakpoints are phone under 560px, tablet 560 to 899px, desktop from 900px. Every page has the same frame: header, `main.bw-main`, and a hairline footer.

## The header: strip, wordmark, prompt

- Every page has exactly one header, the same in every self-hosted app. It starts with the strip (`Strip`, `strip-height`), then the bar: the wordmark (linked to the family hub), the site menu, the account, the apps button and the theme toggle; then an `ink` rule (`rule` weight). All bar controls share one style. On phones the menu, apps and account fold into one `Menu` dropdown. Header dropdowns close on an outside click or Escape.
- The apps button opens the apps launcher, the same in every app, listing the signed-in person's apps from the family hub (`/api/apps`).
- The row under the rule holds only the prompt line.
- The prompt line (`Prompt`) says who you are, which app you are in and where: `user@app:~/place`. Only the user is set by the site; the rest is read off the URL so every site writes it the same way. Use the real signed-in user for `user`, or pass `auth` and let `Whoami` resolve it: `drake` signed in, `you` signed out, `nobody` on a site without sign-in. The user links home to the family hub (`social.bridgewater.digital`). The same subdomain is drawn above the wordmark in the bar (`social.` over `bridgewater.digital`), its trace joining the wordmark's, and links to the top of the app; the wordmark links to the hub. After the `@` is the subdomain (`foobar.bridgewater.digital` → `foobar`, the root → `www`), linking to the app's top. After the colon is the URL path from `~`, in the signature color, each segment a link except the last; an app may relabel a segment (`labels: { '/rooms/3f9a': 'monstera' }`) but never add, drop or re-link one.
- Every site has one signature hue, set once with `Bridgewater.init({ sig: 'teal' })` or `<html data-sig="teal">`. It colors the strip, the wordmark dot, the prompt path, panels and the primary button. This site, the root `bridgewater.digital`, is `teal`; audible is `amber`.

## Dark theme

Dark (`data-theme="dark"`) is its own theme: deep teal-black ground, brighter role colors, like an editor theme. It is not light mode inverted. Follow `prefers-color-scheme` until the user picks; `ThemeToggle` stores the choice. Fill buttons switch to dark text (`on-fill`).

## Logo, favicon, icons

- The mark is Mt. Hood drawn as a single line, its summit a pad, with a Y of circuit trace running down the face to two vias. Use `Mark` or `assets/Logos`. Use the full mark at 24px and above; below that use the favicon form (`assets/Favicons/favicon.svg`: ridge and summit dot only).
- The logotype is monoline geometric lowercase. The dot between the words is a solder point, a solid dot in a pad, with a trace to the open dot of each `i` and, beside the mark, to the solid summit. In code use `Wordmark` so the traces follow the site's signature. Static files in `assets/Logos` are teal (light) or bright teal (dark); pick the `-dark` file on dark grounds. Leave clear space equal to the width of the solder point on every side.
- Favicons: `favicon.svg` plus `favicon-green|purple|amber|orange|pink.svg` for other sites, PNG sizes for fallbacks, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `og-image.png`, `site.webmanifest.json`. A non-teal site copies `assets/Favicons/<hue>/`: the same favicon, PNGs and social image in its signature.
- Icons are 24px, 1.75 stroke, round caps and joins, outline only (`Icon`). Static SVGs in `assets/Icons` are single-ink, light `ink`; in code `Icon` follows `currentColor`. Themes in the set: outdoors (`hood`, `mountain`, `tree`, `tent`, `compass`, `trail`, `water`, `bridge`), family (`home`, `family`), electronics (`chip`, `circuit`, `server`, `plug`, `wifi`, `terminal`, `bolt`) and interface (including `bell`, `info`, `gear`, `restart`).
- Real app icons stay untinted. An app without one gets a letter tile (`AppTile`) in `sig-fill`.
- The skyline (`Skyline`, `assets/Illustration/hood-skyline*.svg`) and `circuit-tile*.svg` are the only decoration: use the skyline once per site at the foot of a home or landing page, the tile as a faint background at most.

## Feedback, data and controls

More pieces, each a `Bridgewater.*` component and a `bw-` class you can also write by hand: `Meter` draws `<div class="bw-meter">`, and a page without the JS can write the same markup. Variants are data attributes: `data-role`, `data-level`, `data-size`. Each folder in `components/` has the rules.

- Messages: `Banner` (one site-wide message under the header rule), `Notice` and `toast()` (what happened after an action; errors stay until dismissed), `Notifications` (the bell in the header, with a purple unread count), `State` (empty, loading and error; no spinners), `Tooltip` (names an icon-only button, never holds anything you need).
- Data: `Meter` (ink fill, amber-text past warn, err past danger, the percent always shown, an optional target mark), `Progress` (work under way, thinner and in `sig-bright`), `DataTable` (sortable, mono numbers on the right), `History` (a strip of squares with a spoken summary), `Time` (a relative time that keeps itself current), `Badge` (mono on a tint, square corners), `Avatar` and `Avatars` (round, neutral).
- Controls: `Tabs` (views of one thing; `.bw-seg`-style toggles stay for ranges and filters), `Breadcrumbs` (inside the content; the prompt line is the site breadcrumb), `Switch` (square track, the word beside it), `CopyField`, `SkipLink` (the `Header` adds it).

## Plain classes

`plain.css` is opt-in: short, unprefixed names for pages written by hand. Load it after `bridgewater.css`. `bridgewater.css` only ever adds `bw-` names, so an app's own `.toast` or `.panel` is never restyled by an update; adopt a shared piece by switching that markup to its `bw-` name.

- Short names for the sixteen above: `.banner`, `.notice`, `.toast`, `.meter`, `.datatable`, `.tabs`, `.switch`, `.copy` and the rest, with the same markup and data attributes as their `bw-` twins.
- A first set with no `bw-` twin yet: `.kv` key/value rows, `.dot.ok|warn|err` status dots, `.keyrow` of `.step`s with `.sq.full|line|mid` and `.h-green|amber`, `.steps` numbered lists, `.panel` and `.panel.alert`, `.field`, `.btn` and `.btn.quiet`, `.actions`, `.seg` toggle groups and `.bk` brackets, `.notes` footnotes, and `.theme-toggle` with `theme.js`.
- Role colors `.public`, `.private`, `.num`, `.warn`, `.err`, and type helpers `.title`, `.lede`, `.soft`, `.muted`, `.mono`, `.stack`.

```html
<link rel="stylesheet" href="/brand/bridgewater.css">
<link rel="stylesheet" href="/brand/plain.css"> <!-- opt-in, after bridgewater.css -->
<script src="/brand/theme.js"></script>          <!-- for .theme-toggle, without bundle.js -->
```

## Astro apps

The same components ship as Astro components in `astro/`, rendered on the server with the same `bw-` markup, for the Astro apps: `Header`, `Meter`, `State`, `Tabs` and the rest, plus `ThemeScript` for the head and `getLauncher()` for the apps launcher. Their sync script copies the folder to `src/components/bridgewater/`. See `astro/README.md`; `test/astro` checks that each one matches its `bundle.js` twin.

## Using it in another app

Install it from GitHub at a release tag. Only tagged releases are installed, never whatever is on `main`, and a plain `node:*-slim` Docker image installs it without git (npm fetches GitHub's tarball over HTTPS):

```bash
npm install github:drakebridgewater/style.bridgewater#v2.1.0
```

Renovate keeps it current: with the Renovate app on the app's repo and this `renovate.json`, it opens a pull request for each new tag, and holds a new major in its own pull request so it is never merged by accident:

```json
{
  "$schema": "https://docs.renovatebot.com/renovate-schema.json",
  "extends": ["config:recommended"],
  "packageRules": [
    { "matchPackageNames": ["@drakebridgewater/style"], "groupName": "bridgewater style", "rangeStrategy": "pin" }
  ]
}
```

### Copying it into the app: bridgewater-copy

Most apps serve the stylesheet, fonts and icons from their own folders. The package's `bridgewater-copy` command copies them there from `node_modules`, as a `bridgewater.json` next to the app's `package.json` says, so no app keeps its own copy script:

```json
{
  "sig": "green",
  "styles": "src/styles/bridgewater",
  "icons": "public",
  "include": ["bridgewater.css", "fonts", "tokens.json", "shapes.json"],
  "manifest": { "name": "Family hub", "short_name": "Family", "start_url": "/" }
}
```

| Field | Meaning |
|---|---|
| `sig` | The app's signature hue: `teal`, `green`, `purple`, `amber`, `orange` or `pink`. It picks the icon set. Set the same hue in the page (`data-sig` or `init({ sig })`). |
| `styles` | The folder the stylesheet, fonts and a `VERSION` file go in. The command owns it and empties it each run, so keep nothing else there. |
| `include` | What goes in `styles`. Default `["bridgewater.css", "fonts"]`. Also `bundle.js`, `index.d.ts`, `plain.css`, `theme.js`, `tokens.css`, `tokens.json`, `tokens.mjs`, and `shapes.json` (the mark, logotype, icon, skyline and site-name geometry, for drawing the components on the server). |
| `icons` | Optional. Where the favicons, app icons and `og-image.png` go (the site root, usually `public`), in the app's hue. |
| `manifest` | Optional. Fields written over the style's `site.webmanifest` into `icons`. Leave it out to keep a hand-written manifest. |

Run it before every build and dev server, and git-ignore what it writes:

```json
"scripts": { "predev": "bridgewater-copy", "prebuild": "bridgewater-copy" }
```

An app with no build step runs it in `postinstall`, and in its Dockerfile from a stage that installs only the style, so the runtime image stays free of dependencies:

```dockerfile
FROM node:24-alpine AS brand
WORKDIR /app
COPY package.json package-lock.json bridgewater.json ./
RUN npm ci --no-audit --no-fund --ignore-scripts && npx bridgewater-copy
# then, in the runtime stage: COPY --from=brand /app/public ./public
```

Then load the stylesheet and the components (add `plain.css` after it only for hand-written pages; see [Plain classes](#plain-classes)). `bridgewater.css` is `tokens.css` and `bundle.css` together, and expects the fonts in `fonts/` next to it, so serve what `bridgewater-copy` writes (or `node_modules/@drakebridgewater/style/components/` as-is):

```html
<link rel="stylesheet" href="/brand/bridgewater.css"> <!-- tokens.css + bundle.css; fonts in /brand/fonts/ -->
<script src="/brand/bundle.js"></script>
<script>
  Bridgewater.init({ sig: 'teal' }); // sets data-sig; sets data-theme from the saved choice or prefers-color-scheme
  const { Strip, Wordmark, Prompt, Panel, Rows, Status, Button, mount } = Bridgewater;
  mount(document.body, Strip());
  mount(document.body, Wordmark());
  mount(document.body, Prompt({ user: 'drake' })); // on foobar.bridgewater.digital/rooms: drake@foobar:~/rooms
</script>
```

With a bundler, import the CSS and the components as a module. The types come with it:

```ts
import '@drakebridgewater/style/bridgewater.css';
import { init, Header, type HeaderProps } from '@drakebridgewater/style';

init({ sig: 'teal' });
const nav: HeaderProps['nav'] = [{ label: 'Events', href: '/events', current: true }];
document.body.prepend(Header({ auth: { source: '/oauth2/userinfo' }, nav }));
```

The components build DOM, so call them in the browser (in a framework, from a mount effect, not during server rendering). Importing the module on a server is safe.

Where a color is needed outside CSS (a chart library, a canvas, a native app, an email), read it from the package rather than copying the hex:

```js
import { colors, sig } from '@drakebridgewater/style/tokens';
colors.light.teal;              // '#00748a'
colors.dark.orange;             // '#ff8d57'
sig('pink', 'sig-fill', 'dark'); // the pink site's button fill in dark
```

Apps in other languages read `tokens.json` directly: each color token has a `light` and `dark` hex, or a `{name}` alias to another token.

The fonts are self-hosted in `components/fonts/`. It holds Fira Sans 400, 500 and 600 and the variable Fira Code, latin and latin-ext only, under the SIL Open Font License. Nothing loads from Google, so LAN-only apps keep their type when the internet is down. Until Fira arrives, text shows in a local Arial or Menlo sized to Fira's widths, so the page does not reflow. That stand-in is a loading fallback, not a typeface choice.

## Releasing

Versions follow what an app on `^1` can take without changes:

- Patch (`1.0.1`): a color value tuned, a fix. Same token names, same meaning.
- Minor (`1.1.0`): a new token, component or signature hue. Nothing removed.
- Major (`2.0.0`): a token renamed or removed, or a role given a new meaning. Apps must opt in.

```bash
npm version minor
```

That runs the build, commits the generated files with the new version and tags it (`v1.1.0`). Push the commit and the tag with `git push --follow-tags`, and add a line to `CHANGELOG.md` saying what changed.

## Never

Cream or beige grounds. Serif type. Bordered white cards as the default container. Drop shadows. Gradients other than the signature strip. Pill buttons. Uppercase letter-spaced labels. Emoji. Color used only to decorate. Faded text for disabled states. Inter, Roboto, Arial, Geist.
