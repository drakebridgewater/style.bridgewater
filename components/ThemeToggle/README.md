A theme toggle: an icon button that switches `data-theme` between `light` and `dark` and remembers the choice.

Takes optional `size` (`sm`). It shows the icon of the theme it will switch to, keeps `aria-pressed` and `aria-label` in step, and stores the choice in `localStorage` (silently skipped where unavailable). `Bridgewater.theme.get()`, `.set()` and `.toggle()` do the same from code.

- Follow `prefers-color-scheme` until the person picks. `Bridgewater.init()` does this when `html` has no `data-theme`.
- Dark is its own theme; the toggle only switches between the two.
