How full something is. Classes `.bw-meter`, `.bw-meter__label`, `.bw-meter__value`, `.bw-meter__bar`, `.bw-meter__fill`, `.bw-meter__mark`, `.bw-meter__key`, `.bw-meter__key-mark`, `.bw-meter__note` (short names `.meter`, `.meter__label`, `.meter__value`, `.meter__bar`, `.meter__fill` in `plain.css`); component `Meter`.

Provide `label` and `value`, and optionally `max` (default 100), `text` (the value as people say it, "1.7 / 4 TB"), `warn` and `danger` (fractions of max, default 0.8 and 0.95).

- The fill is ink while things are fine, amber-text past `warn` and err past `danger`.
- The percent is always shown in mono, so color is never the only signal.
- By hand, set the width on `.bw-meter__fill` and the level with `data-level="warn"` or `"err"`.
- `mark` puts an ink tick at a target, in the same units as `value` (timeoff's planned allowance). `markLabel` names it in a key under the bar ("12 d planned"), and `note` adds a word there, amber once the value is past the mark ("2 d over plan"). The tick has a thin page-colored outline, so it shows over any fill.
- For work under way (an upload, a sync), use `Progress`, not `Meter`.
