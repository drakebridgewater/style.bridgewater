The mark, the logotype and their lockups, as static SVG for places that cannot run the components (README banners, slides, print, other people's sites).

All files are fixed-ink: an `<img>` cannot inherit color. Light-ground files use ink `#14282b`, trace `#00748a` and summit/dot `#0087a0`. The `-dark` files use `#e6f0f1`, `#38c3dc` and `#4fd3ea` for deep teal-black grounds. In code use `Mark` and `Wordmark` instead, so the traces follow the site's signature.

- `bridgewater-logo*.svg`: horizontal lockup, mark then logotype. The default for headers and documents. The dot between the words is a solder point: a trace runs from it to the solid summit and to the open dot of each `i`.
- `bridgewater-logo-stacked*.svg`: mark over logotype, for square or narrow spaces.
- `bridgewater-wordmark*.svg`: logotype only, from 20px tall.
- `bridgewater-mark*.svg`: the Hood mark alone, from 24px; below that use `Favicons/favicon.svg`.
- Leave clear space equal to the width of the solder point on every side, and keep the trace clear of other content. Do not recolor, outline or add a tile.

Generated from `assets-src/Logos/` by `npm run build`: edit the templates there, not these files.
