Favicons, app icons and the social image for `bridgewater.digital`; the teal set is the default and one SVG exists for each other signature hue.

- `favicon.svg`: ridge and summit dot on a deep teal-black tile; the primary favicon. `favicon-green`, `-purple`, `-amber`, `-orange`, `-pink` recolor the dot for sites with that signature.
- `favicon-16.png`, `favicon-32.png`, `favicon-48.png`: raster fallbacks of the same tile.
- `apple-touch-icon.png` (180, square, no rounding: iOS rounds it), `icon-192.png`, `icon-512.png` (full mark with trace and vias), `icon-maskable-512.png` (full mark inside the maskable safe zone).
- `og-image.png`: 1200 x 630 social card, dark ground, logo and skyline.
- `site.webmanifest.json`: save it as `site.webmanifest` in the site root. The manifest names the three PNG icons; `theme_color` and `background_color` are the dark `page` color.

Head snippet, with the files in the site root:

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="{page@dark}">
<meta property="og:image" content="https://bridgewater.digital/og-image.png">
```

For a legacy `favicon.ico`: `magick favicon-16.png favicon-32.png favicon-48.png favicon.ico`.

Generated from `assets-src/Favicons/` by `npm run build`: edit the templates there, not these files. The PNGs are rendered from `apple-touch-icon.svg`, `app-icon.svg`, `app-icon-maskable.svg`, `og-image.svg` and `favicon.svg` by `npm run pngs`.
