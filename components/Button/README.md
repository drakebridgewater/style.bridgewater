The button: a square-cornered control with four variants, rendered as a `button`, or as an `a` when `href` is given.

Provide `label`, `variant` (`primary` | `secondary` | `quiet` | `danger`, default `secondary`), `size` (`sm`), `icon` (an `Icon` name), `iconOnly` with `ariaLabel`, `href`, `disabled`, `type` and `onClick`.

- One `primary` per view: it takes the signature fill and `on-sig` text. `danger` is for destructive actions only and uses the `red` role.
- Labels are verbs in sentence case: "Save", "Restart service".
- Disabled turns the button grey (`panel` ground, `comment` text). Never lower its opacity.
- Icon-only buttons need `ariaLabel`. No pill buttons: the radius is `radius-sm`.
