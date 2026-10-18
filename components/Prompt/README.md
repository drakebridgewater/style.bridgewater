The prompt line: who you are, which app you are in and where you are in it, in one line, `user@app:~/place`, set in Fira Code.

Provide `user` (the real signed-in user), `app` (the current app's name, or `{label, href}`) and `path` as an array of strings or `{label, href}` objects, or a string like `"~/monstera"`. The path is the breadcrumb, in `sig`: every segment is a link except the last, which is `aria-current="page"`.

- The user name links to the person's home, the family hub at `https://social.bridgewater.digital`. Change it with `userHref`; pass `null` for plain text.
- The app name links to the app's homepage. A string `app` links to `/`; give `{label, href}` when the app lives under a path. Use the app's short lowercase name: `social`, `plants`, `audiobooks`.
- Without `app`, the slot shows `host` (default `omega`), unlinked. Use that only for pages that belong to no app.
- Always show the real signed-in user; use `you` only when signed out. Pass `auth` (as for `Whoami`) instead of `user` to fill it in from the session.
- The path starts at `~`, the app's root. Keep segments to the page's real hierarchy.
- It is mono and one line; let it wrap on phones rather than truncate.
