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

The PNGs in `assets/Favicons` cannot be built from tokens, so `png-colors.json` records the dark-theme colors they were drawn with. When one of those tokens changes, `npm run build` and `npm run check` fail and name it. To clear it:

1. `npm run pngs` re-renders `favicon-16.png`, `favicon-32.png` and `favicon-48.png` from `assets/Favicons/favicon.svg`. It needs `rsvg-convert` (`brew install librsvg`).
2. Redraw `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` and `og-image.png` by hand with the new colors. They have no source SVG.
3. Run `npm run build -- --pngs-rendered` to record the new colors, and commit.
