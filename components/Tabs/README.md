Views of the same thing on one page: overview, logs, settings of a service. Classes `.bw-tabs` (short names `.tabs` in `plain.css`) on a `role="tablist"`; component `Tabs({ tabs, selected, label, onChange })`, each tab `{ label, count, panel }`.

- The current tab is ink with a sig rule under it. An optional count is purple mono.
- Arrow keys, Home and End move between tabs.
- `.seg` stays for ranges and filters; tabs are for views. For tabs that are separate pages, use links with `aria-current="page"` in a `.tabs` row.
