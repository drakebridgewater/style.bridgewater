The templates every file in `assets/` is built from. Edit here, never in `assets/`: `npm run build` overwrites it, and `npm run check` (CI) fails if the two drift.

A template is the file with each color written as a token name from `tokens.json`: `stroke="{ink}"`, `fill="{teal-bright}"`. The build swaps in the token's hex for the output's theme. `{ink@dark}` pins a theme (the READMEs use this). An unknown name stops the build.

The folder decides what each template makes:

- `Logos/`, `Illustration/`: one file per theme. `bridgewater-logo.svg` makes `bridgewater-logo.svg` (light) and `bridgewater-logo-dark.svg`.
- `Icons/`: one light file, fixed `ink`.
- `Favicons/`: dark. `favicon.svg` is made once per signature hue (`favicon.svg` for teal, then `favicon-green.svg`, `favicon-pink.svg` and so on), with `{sig}` taking each hue's color. `site.webmanifest.json` is a template too.
- `README.md` in any folder: copied with its placeholders filled.

Every SVG and JSON file in `assets/` must have a template, so a new asset starts here. Colors that are not UI tokens (the far ridge and circuit tile greys) are the `illustration` shades in `tokens.json`: `quiet` and `quiet-strong`.

Some SVGs carry a C2PA provenance block from the tool that first wrote them. The build keeps it, so a rebuild with unchanged colors is byte-identical. Once a color changes, its content hash no longer matches, which C2PA readers report as edited after signing.

## The PNGs

Every PNG in `assets/Favicons` is rendered from an SVG there, which is built from a template here:

- `favicon-16.png`, `favicon-32.png`, `favicon-48.png` from `favicon.svg`.
- `apple-touch-icon.png` (180) from `apple-touch-icon.svg`: square, iOS rounds it.
- `icon-192.png`, `icon-512.png` from `app-icon.svg`: the mark with heavier strokes on a rounded tile.
- `icon-maskable-512.png` from `app-icon-maskable.svg`: the same mark scaled 0.72 into the maskable safe zone.
- `og-image.png` (1200 x 630) from `og-image.svg`, which pulls in the logo and skyline with `{include:Logos/bridgewater-logo.svg}`. An include inlines another template's drawing, so its geometry stays in one place.

The list lives in `scripts/pngs.mjs`. A PNG can't be rebuilt byte-for-byte on every machine, so `npm run build` doesn't make them. Instead, `png-colors.json` records the dark-theme colors they were last rendered with: every token their templates use. When one of those changes, `npm run build` and `npm run check` fail and name it. To clear it, run `npm run pngs` and commit. It builds the SVGs, records the colors and renders all eight PNGs. It needs `rsvg-convert` (`brew install librsvg`).
