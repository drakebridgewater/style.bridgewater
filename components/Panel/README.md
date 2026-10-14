A panel: a tinted ground with a `rule`-weight top rule in its role color, for the one thing on a view that stands apart.

Provide `role` (`teal` | `green` | `purple` | `amber` | `orange` | `red` | `pink`; omit to use the site's signature), `title` and children. Default is the signature: `sig-tint` with a `sig` rule.

- One panel per view. Everything else is grouped by hairlines and space, not boxes.
- Text inside is `ink`, `comment`, `soft` or a role color; all hold 4.5:1 on every tint.
- Use a role other than the signature only when the panel carries that role's meaning: `orange` for a failure, `red` for something destructive or wrong, `amber` for needs attention, `green` for confirmation.
- Never nest panels and never give a panel a shadow or a left accent border.
