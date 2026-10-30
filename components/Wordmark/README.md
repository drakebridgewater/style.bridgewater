The `bridgewater.digital` logotype, drawn as monoline geometric lowercase letters, optionally preceded by the mark. The dot between the two words is a solder point: a solid dot in a pad, with a trace running up to a bus that drops onto the open dot of each `i` and, when the mark is shown, onto the solid summit of the mountain. It renders as one SVG.

Provide `height` (logotype height in px, default 28), `mark` (default true) and `href` (renders an `a`). It exposes `aria-label="bridgewater.digital"`.

With `site` (a subdomain, such as `social`), the site name is drawn above the wordmark in the same monoline letters, larger, and ends in its own solder point. Its trace rises to a bus over the name, drops onto each open `i` dot, runs right and comes down into the wordmark's junction, where the wordmark's own dot splits its trace. The name links to `siteHref` (default `/`, the top of the app) and the wordmark to `href` (default the family hub). `height` defaults to 20 here, since the lockup is taller. A long name shrinks to keep clear of the trace; a name with a character outside `a-z`, `0-9` and `-` is left out. `Header` draws this for you from the URL.

- Always lowercase; never retype it in a font. Use this component or the files in `assets/Logos`.
- The solder point, the trace and the open `i` dots follow `data-sig`; the letters stay `ink`.
- Leave clear space equal to the width of the solder point on every side; keep the trace clear of other content. Minimum height 20px; below that use `Mark` alone.
- Use once per page, in the header.
