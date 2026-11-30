A row of squares, oldest first: uptime or a habit over days. Classes `.bw-history`, `.bw-history__squares`, `.bw-history__sq`, `.bw-history__meta` (short names `.history`, `.history__squares`, `.history__sq`, `.history__meta` in `plain.css`); component `History`.

Provide `days` (each `full`, `mid`, `line` or `none`, or `{ value, hue }`) and `label`, and optionally `hue` (`green` default, `amber`, `err`, `ink`), `start`, `summary` and `end`.

- `label` is read in place of the squares, so it must say the summary in words.
- The meta line under the strip repeats that summary for sighted readers.
