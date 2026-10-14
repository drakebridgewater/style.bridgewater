A status: a dot and a mono word, one role per state, so color never carries the meaning alone.

Provide `state` (`public` | `ok` | `private` | `attention` | `down` | `off`) and optionally `label` (defaults to the state name).

- Roles: `public` and `ok` are `green`, `private` is `teal`, `attention` is `amber-text`, `down` is `orange`, `off` is grey `comment`.
- Keep the word. Never ship a bare dot.
- Do not invent states; map new ones to an existing role.
