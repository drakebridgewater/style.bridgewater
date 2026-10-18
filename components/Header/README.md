The page header: signature strip, then the bar (wordmark, site menu, theme toggle), an `ink` rule, then the prompt line.

Provide `user` or `auth`, `app`, `userHref`, `host`, `path` (as for `Prompt`), `nav` (the site menu: `{ label, href, current, children }` items), `home` (the wordmark's link, default `/`) and `themeToggle` (default true). It returns a `header` element; place it first in `body`.

- One header per page, always in this order. Do not add a second navigation bar above it.
- Site-wide navigation lives in the bar, right of the wordmark and before the theme toggle: plain links in `ink`, the current page on `sig-tint` in `sig`, a hover ground of `panel`. Below 720px it folds into one `Menu` button with a dropdown. An item with children opens a dropdown of its own.
- Keep the menu to a handful of top-level destinations; the prompt line is the breadcrumb, not the menu.
