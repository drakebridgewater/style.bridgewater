How full something is. Classes `.bw-meter`, `.bw-meter__label`, `.bw-meter__value`, `.bw-meter__bar`, `.bw-meter__fill` (short names `.meter`, `.meter__label`, `.meter__value`, `.meter__bar`, `.meter__fill` in `plain.css`); component `Meter`.

Provide `label` and `value`, and optionally `max` (default 100), `text` (the value as people say it, "1.7 / 4 TB"), `warn` and `danger` (fractions of max, default 0.8 and 0.95).

- The fill is ink while things are fine, amber-text past `warn` and err past `danger`.
- The percent is always shown in mono, so color is never the only signal.
- By hand, set the width on `.bw-meter__fill` and the level with `data-level="warn"` or `"err"`.
