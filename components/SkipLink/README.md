The first thing on every page: hidden until Tab focuses it, then a sig button in the corner that jumps past the header. `Header` adds it; pass `skip: false` to leave it out, or an id to aim it. Classes `.bw-skip` (short names `.skip` in `plain.css`); component `SkipLink({ target, label })`.

- It targets the element with id `main`, or else the first `main`, and moves focus there.
