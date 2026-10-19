The shared look of every `*.bridgewater.digital` site: color tokens, base styles and components in one stylesheet, a small JS component library for a uniform UI flow, and the logo, favicon, icon and illustration set. Load `tokens.css` and `bundle.css` (together they are the one stylesheet), then `bundle.js`, and build with `Bridgewater.*` components. `DESIGN.md` explains the reasoning behind each rule.

## Content fundamentals

- Write plain statements in sentence case. Address the reader as "you"; on personal pages the owner speaks as "I". No emoji, no exclamation marks, no marketing adjectives.
- The wordmark is always lowercase: `bridgewater.digital`. Site and page names follow how people say them: "Home server", "Plants", "Audiobooks".
- Say the state, then the fact: "nas is down. Last seen 14 minutes ago." Machine facts (hostnames, counts, states, paths, versions) are set in Fira Code: `nas.bridgewater.digital`, `12 services`, `down`.
- Labels name the thing, not the action: "Display name", not "Enter your display name". Buttons are verbs: "Save", "Restart service".

## Color

Each hue is a role, the same on every site. A color that carries no meaning is `ink` or grey.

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
| `red` | Destructive and wrong: Delete, an invalid field; what you did or must fix. Never a signature |
| `pink-text` | jordan signature: text, links, prompt path, primary button fill |
| `pink` | jordan signature fill and mark: strip, dot (3.8:1, not for light-theme text) |
| `amber` | audible signature: strip and button fill, with `on-bright` text |
| `line` | Hairlines, decorative |

- Set text only in `ink`, `comment`, `soft` or a role color from the text-safe column above. Set fills only from `*-bright`, `amber`, `pink` or `sig-fill`. A `*-bright` color is never text.
- Put text on `page`, `panel` or a `*-tint`; all hold 4.5:1 in both themes. Marks (field borders, focus rings, dots) hold 3:1: borders use `line-strong`.
- Unavailable items turn grey (`panel` ground, `comment` text). Never lower opacity.
- Status always carries a word as well as a color: `public`, `private`, `attention`, `down`.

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
- The prompt line (`Prompt`) says who you are, which app you are in and where: `user@app:~/place`. Use the real signed-in user for `user`, or pass `auth` and let `Whoami` resolve it: `drake` signed in, `you` signed out, `nobody` on a site without sign-in. The user links home to the family hub (`social.bridgewater.digital`); `app` is the current app's short name and links to its homepage (without one the slot shows the host, `omega`); the path after the colon is the breadcrumb within the app, in the signature color, each segment a link except the last.
- Every site has one signature hue, set once with `Bridgewater.init({ sig: 'teal' })` or `<html data-sig="teal">`. It colors the strip, the wordmark dot, the prompt path, panels and the primary button. This site, the root `bridgewater.digital`, is `teal`; jordan sites are `pink`; audible is `amber`.

## Dark theme

Dark (`data-theme="dark"`) is its own theme: deep teal-black ground, brighter role colors, like an editor theme. It is not light mode inverted. Follow `prefers-color-scheme` until the user picks; `ThemeToggle` stores the choice. Fill buttons switch to dark text (`on-fill`).

## Logo, favicon, icons

- The mark is Mt. Hood drawn as a single line, its summit a pad, with a Y of circuit trace running down the face to two vias. Use `Mark` or `assets/Logos`. Use the full mark at 24px and above; below that use the favicon form (`assets/Favicons/favicon.svg`: ridge and summit dot only).
- The logotype is monoline geometric lowercase. The dot between the words is a solder point, a solid dot in a pad, with a trace to the open dot of each `i` and, beside the mark, to the solid summit. In code use `Wordmark` so the traces follow the site's signature. Static files in `assets/Logos` are teal (light) or bright teal (dark); pick the `-dark` file on dark grounds. Leave clear space equal to the width of the solder point on every side.
- Favicons: `favicon.svg` plus `favicon-green|purple|amber|orange|pink.svg` for other sites, PNG sizes for fallbacks, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `og-image.png`, `site.webmanifest.json`.
- Icons are 24px, 1.75 stroke, round caps and joins, outline only (`Icon`). Static SVGs in `assets/Icons` are single-ink `#14282b`; in code `Icon` follows `currentColor`. Themes in the set: outdoors (`hood`, `mountain`, `tree`, `tent`, `compass`, `trail`, `water`, `bridge`), family (`home`, `family`), electronics (`chip`, `circuit`, `server`, `plug`, `wifi`, `terminal`, `bolt`) and interface.
- Real app icons stay untinted. An app without one gets a letter tile (`AppTile`) in `sig-fill`.
- The skyline (`Skyline`, `assets/Illustration/hood-skyline*.svg`) and `circuit-tile*.svg` are the only decoration: use the skyline once per site at the foot of a home or landing page, the tile as a faint background at most.

## Using it

```html
<link rel="stylesheet" href="/bridgewater.css"> <!-- tokens.css + bundle.css, concatenated -->
<script src="/bundle.js"></script>
<script>
  Bridgewater.init({ sig: 'teal' }); // sets data-sig; sets data-theme from the saved choice or prefers-color-scheme
  const { Strip, Wordmark, Prompt, Panel, Rows, Status, Button, mount } = Bridgewater;
  mount(document.body, Strip());
  mount(document.body, Wordmark());
  mount(document.body, Prompt({ user: 'drake', app: 'plants', path: [{ label: '~', href: '/' }, 'place'] }));
</script>
```

The fonts are self-hosted: serve `components/fonts/` as `/fonts/`, next to `bridgewater.css`. It holds Fira Sans 400, 500 and 600 and the variable Fira Code, latin and latin-ext only, under the SIL Open Font License. Nothing loads from Google, so LAN-only apps keep their type when the internet is down. Until Fira arrives, text shows in a local Arial or Menlo sized to Fira's widths, so the page does not reflow. That stand-in is a loading fallback, not a typeface choice.

## Never

Cream or beige grounds. Serif type (except the name on jordan.bayl.es). Bordered white cards as the default container. Drop shadows. Gradients other than the signature strip. Pill buttons. Uppercase letter-spaced labels. Emoji. Color used only to decorate. Faded text for disabled states. Inter, Roboto, Arial, Geist.
