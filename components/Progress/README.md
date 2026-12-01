Work under way: an upload, a sync, a backup run. Classes `.bw-progress`, `.bw-progress__label`, `.bw-progress__value`, `.bw-progress__bar`, `.bw-progress__fill` (short names in `plain.css`); component `Progress`.

Provide `label`, and optionally `value` with `max` (default 100), `text` ("1.3 / 3.1 GB", shown before the percent) and `failed`. The returned element has `update({ value, text, failed })`.

- Thinner than a meter and in `sig-bright`, so it never reads as "how full". That is `Meter`.
- Without a value it slides; with reduced motion it sits still at low strength.
- `failed` turns the bar err and the value says where it stopped ("failed at 71%"). Keep the row so people can see which one failed.
- On success, replace it with a `Notice` ("Uploaded.") or remove the row.
- By hand, set the fill's width, `aria-valuenow`, and `data-state="indeterminate"` or `"err"`.
