A message about the whole site, under the header rule: maintenance, an expiring certificate, a service down. Classes `.bw-banner` (short names `.banner` in `plain.css`); component `Banner`.

Provide `message`, and optionally `role` (`sig` | `attention` | `err`, default `sig`), `action` (`{ label, href }` or `{ label, onClick }`), `dismiss` (default `true`), `id` (remembers a dismissal in localStorage) and `onDismiss`.

- One banner at a time, placed right after the `Header`.
- `sig` is news, `attention` needs doing soon, `err` is something down. The icon follows the role.
- Pass `dismiss: false` while the thing it reports is still true; remove the banner when it is fixed.
- By hand: `<div class="bw-banner" data-role="attention"><svg>…</svg><p class="bw-banner__text">… <a href="…">Renew</a></p><button class="bw-dismiss" aria-label="Dismiss">…</button></div>`.
