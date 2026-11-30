Plain classes: short, unprefixed names for pages written by hand (a static site, a single HTML file). They live in `plain.css`, which is opt-in: load it after `bridgewater.css`. `bridgewater.css` itself only adds `bw-` names, so no update can restyle an app's own classes.

The sixteen feedback, data and control pieces (`Banner`, `Meter`, `Tabs` and the rest) also have short names here: `.banner` is `.bw-banner`, with the same markup and data attributes. Their folders describe them. This page lists the first set, which has no `bw-` twin yet.

| Class | What it is | Same as |
|---|---|---|
| `.kv` | Key/value rows on a `<dl>`: keys in `comment`, values in `ink`, hairline between rows. Add `.mono` to a value that is a machine fact. | `.bw-facts`, with rules |
| `.dot.ok` `.dot.warn` `.dot.err` | An 8px status dot. Always followed by a word: `<span class="dot err"></span><span class="mono err">down</span>`. A bare `.dot` is grey (off). | the dot of `.bw-status` |
| `.keyrow` > `.step` > `.sq` | A key for what a site's steps measure. `.sq.full` met, `.sq.mid` part-way (bottom half filled), `.sq.line` not yet; `.h-green` or `.h-amber` picks the hue, `ink` if neither. `.sq` also works on its own, as a row of squares. | |
| `.panel` `.panel.alert` | The one thing that stands apart: `sig-tint` ground and a `sig` rule. `.alert` is the attention role, `amber-tint` with an `amber-text` rule. One per view. | `.bw-panel`, `.bw-panel[data-role="amber"]` |
| `.steps` | An `<ol>` numbered `01`, `02` in mono `purple`, hairline between items. | |
| `.field` | A form field: `<label>` above, the control, `.hint` below. `data-invalid` turns the border `red`. | `.bw-field` |
| `.btn` `.btn.quiet` | `.btn` is the signature fill (the primary button); `.btn.quiet` is a text button in `teal`. | `.bw-btn--primary`, `.bw-btn--quiet` |
| `.actions` | A row of buttons, right-aligned, verb last. | `.bw-form__actions` |
| `.seg` | A mono toggle group of `<button>`s. The current one (`.on` or `aria-pressed="true"`) is bracketed: `day [week] month`. The brackets are always there but invisible on the others, so nothing shifts. | |
| `.bk` | Brackets any other control: `[ edit ]`. | |
| `.notes` | Footnotes under the prose, an `<ol>` in `small` with `purple` mono numbers. Mark the reference with `<sup class="ref"><a href="#n1">1</a></sup>`. | |
| `.theme-toggle` | The light/dark switch: an empty `<button class="theme-toggle"></button>`. `theme.js` fills in the icon and label and wires it. | `ThemeToggle` |
| `.public` `.private` `.num` `.warn` `.err` | Role colors for words: `green`, `teal`, `purple` mono, `amber-text`, `err`. | |
| `.title` `.lede` `.soft` `.muted` `.mono` `.stack` | Type helpers: `h1` size, a larger `soft` intro paragraph, `soft`, `comment`, Fira Code, a column with `space-4` gaps. | `.bw-soft`, `.bw-comment`, `.bw-mono`, `.bw-stack` |

- `.err` and `.dot.err` use the `err` token, a deeper orange close to red. Red itself stays for what is destructive or what you did wrong.
- These names are generic (`.warn`, `.title`, `.btn`), which is why they are opt-in. In an app with its own stylesheet, use the `bw-` pieces instead.

## theme.js

For a page without `bundle.js`. Load it in `<head>` so the theme is set before the page paints:

```html
<link rel="stylesheet" href="/brand/bridgewater.css">
<link rel="stylesheet" href="/brand/plain.css">
<script src="/brand/theme.js"></script>
...
<button class="theme-toggle"></button>
```

It sets `data-theme` on `<html>` from the saved choice, else `prefers-color-scheme`, follows the system until the person picks, and wires every `button.theme-toggle`. It shares the saved choice (`bw-theme`) and the `bw-themechange` event with `bundle.js`, so a page can load both. `window.BridgewaterTheme` has `get()`, `set(theme)` and `toggle()`.
