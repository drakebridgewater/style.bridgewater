The templates every file in `assets/` is built from. Edit here, never in `assets/`: `npm run build` overwrites it, and `npm run check` (CI) fails if the two drift.

A template is the file with each color written as a token name from `tokens.json`: `stroke="{ink}"`, `fill="{sig-bright}"`. The build swaps in the token's hex for the output's theme. `{ink@dark}` pins a theme (the READMEs use this). An unknown name stops the build.

The signature names (`{sig}`, `{sig-bright}`, `{sig-fill}`, `{sig-tint}`, `{on-sig}`) take the output's signature hue through the mappings in `tokens.json`: teal unless the folder's rule makes a file per hue. The logos, illustrations and favicons draw their trace and dots with `{sig}` and `{sig-bright}`, never `{teal}`, so a per-hue output recolors them.

The folder decides what each template makes:

- `Logos/`, `Illustration/`: one file per theme. `bridgewater-logo.svg` makes `bridgewater-logo.svg` (light) and `bridgewater-logo-dark.svg`.
- `Icons/`: one light file, fixed `ink`.
- `Favicons/`: dark. Every SVG is made for teal at the top of `assets/Favicons/`, and the ones the PNGs are drawn from once more per other signature hue in its folder (`green/app-icon.svg`, `pink/og-image.svg`, ...). `favicon.svg` also keeps its flat per-hue copies, `favicon-green.svg`, `favicon-pink.svg` and so on. `site.webmanifest.json` is a template too.
- `README.md` in any folder: copied with its placeholders filled.

Every SVG and JSON file in `assets/` must have a template, so a new asset starts here. Colors that are not UI tokens (the far ridge and circuit tile greys) are the `illustration` shades in `tokens.json`: `quiet` and `quiet-strong`.

Some SVGs carry a C2PA provenance block from the tool that first wrote them. The build keeps it, so a rebuild with unchanged colors is byte-identical. Once a color changes, its content hash no longer matches, which C2PA readers report as edited after signing.

## The PNGs

Every PNG in `assets/Favicons` is rendered from an SVG beside it, which is built from a template here. The top level is the teal set; each other signature hue's folder (`green/`, `purple/`, `amber/`, `orange/`, `pink/`) has `favicon-32.png` and the five app and social PNGs below, in that hue:

- `favicon-16.png`, `favicon-32.png`, `favicon-48.png` from `favicon.svg`.
- `apple-touch-icon.png` (180) from `apple-touch-icon.svg`: square, iOS rounds it.
- `icon-192.png`, `icon-512.png` from `app-icon.svg`: the mark with heavier strokes on a rounded tile.
- `icon-maskable-512.png` from `app-icon-maskable.svg`: the same mark scaled 0.72 into the maskable safe zone.
- `og-image.png` (1200 x 630) from `og-image.svg`, which pulls in the logo and skyline with `{include:Logos/bridgewater-logo.svg}`. An include inlines another template's drawing, so its geometry stays in one place.

The lists live in `scripts/pngs.mjs` (`PNGS` for teal, `HUE_PNGS` for each other hue). A PNG can't be rebuilt byte-for-byte on every machine, so `npm run build` doesn't make them. Instead, `png-colors.json` records, per hue, the dark-theme colors they were last rendered with: every token their templates use, with the `sig` names resolved to that hue's tokens. When one of those changes, or a hue is added, `npm run build` and `npm run check` fail and name it (`green: green (dark) #3fd69b -> ...`). To clear it, run `npm run pngs` and commit. It builds the SVGs, records the colors and renders every PNG: eight teal, six per other hue. It needs `rsvg-convert` (`brew install librsvg`).
