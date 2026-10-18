The prompt line: who you are and where you are in one line, `user@omega:~/place`, set in Fira Code.

Provide `user` (the real signed-in user), `host` (default `omega`) and `path` as an array of strings or `{label, href}` objects, or a string like `"~/plants/monstera"`. The path is the breadcrumb, in `sig`: every segment is a link except the last, which is `aria-current="page"`.

- Always show the real signed-in user; use `you` only when signed out. Pass `auth` (as for `Whoami`) instead of `user` to fill it in from the session.
- The path starts at `~`, the site root. Keep segments to the page's real hierarchy.
- It is mono and one line; let it wrap on phones rather than truncate.
