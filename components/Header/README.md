The page header: signature strip, wordmark with the theme toggle, an `ink` rule, then the prompt line.

Provide `user` or `auth`, `app`, `userHref`, `host`, `path` (as for `Prompt`), `home` (the wordmark's link, default `/`) and `themeToggle` (default true). It returns a `header` element; place it first in `body`.

- One header per page, always in this order. Do not add a second navigation bar above it.
- Site-wide navigation goes below the header as plain links in `teal`, separated by space, not as tabs or pills.
