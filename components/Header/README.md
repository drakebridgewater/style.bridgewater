The page header, and the only one on the page: signature strip, then the bar (wordmark, site menu, actions, account, theme toggle), an `ink` rule, then the prompt line.

Provide `user` or `auth`, `app`, `userHref`, `host`, `path` (as for `Prompt`); `nav` (the site menu: `{ label, href, current, children }` items); `account` (`{ label, name, detail, items }` when signed in) or `signIn` (an href when signed out); `actions` (extra controls such as an apps button); `home` (the wordmark's link, default `/`) and `themeToggle` (default true). It returns a `header` element; place it first in `body`.

- One header per page, always in this order. Everything that acts on the whole site lives in the bar: the menu, an apps button, the account and the theme toggle. Do not add a second row of controls or a second navigation bar.
- The row under the `ink` rule holds the prompt line and nothing else.
- Every control in the bar has one style, whatever it is: menu links, dropdown triggers (a sub-menu, the account, `Menu`), action buttons and the theme toggle. No borders, `ink` text, the same height and padding, a `panel` ground on hover or while its dropdown is open, and the current page in `sig` on `sig-tint`. Dropdown triggers end in a mono `+` (`−` when open). Never mix bordered buttons and plain links in the bar.
- The account is labelled with the person's first name; its dropdown starts with their full name and a mono detail (email or username), then the account links. Signed out, it is `Sign in`.
- Below 900px the bar is wordmark, `Menu` and theme toggle. The links and the account links fold into that one dropdown, the account under a hairline. `actions` are hidden there, so give anything in them another route (a menu entry or a tab).
- Every dropdown closes on a click outside it or on Escape, and opening one closes the others. `Header` and `Bridgewater.init()` wire this for any `details` inside `.bw-header`; a server-rendered header needs the same few lines of script.
- Keep the menu to a handful of top-level destinations; the prompt line is the breadcrumb, not the menu.
