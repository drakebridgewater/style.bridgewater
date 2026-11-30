The page header, and the only one on the page: signature strip, then the bar (wordmark, site menu, account, apps, theme toggle), an `ink` rule, then the prompt line. Every self-hosted app uses this same header, so moving between apps feels like one site.

Provide `user` or `auth`, `userHref`, `labels` and `url` (as for `Prompt`; the prompt's app and path come from the URL); `nav` (the site menu: `{ label, href, current, children }` items); `account` (`{ label, name, detail, items }` when signed in) or `signIn` (where Sign in goes when signed out; default `https://authelia.bridgewater.digital/?rd=` and this page); `apps` (the apps list URL, or `false`); `home` (the wordmark's link, default the family hub) and `themeToggle` (default true). It returns a `header` element; place it first in `body`.

- One header per page, always in this order. Everything that acts on the whole site lives in the bar: the menu, the account, the apps button and the theme toggle. Do not add a second row of controls or a second navigation bar.
- On every subdomain the site name sits above the wordmark (`Wordmark` with `site`), read off the URL like the prompt: `social.bridgewater.digital` shows `social.`. `site: false` leaves it out; the root site has none.
- The wordmark goes home to the family hub (`https://social.bridgewater.digital`), as does the user name in the prompt. The site name above it, and the app name in the prompt, go to the top of the current app.
- The row under the `ink` rule holds the prompt line and nothing else.
- Every control in the bar has one style, whatever it is: menu links, dropdown triggers (a sub-menu, the account, `Menu`), the apps button and the theme toggle. No borders, `ink` text, the same height and padding, a `panel` ground on hover or while its dropdown is open, and the current page in `sig` on `sig-tint`. Dropdown triggers end in a mono `+` (`−` when open). Never mix bordered buttons and plain links in the bar.
- The account is labelled with the person's first name; its dropdown starts with their full name and a mono detail (email or username), then the account links. Signed out, it is `Sign in`, always: without `account` the header shows it whether or not `signIn` is given.
- The apps button (the `grid` icon) sits between the account and the theme toggle in every app. It opens the apps launcher: a search dialog over the person's apps, also on `/` and Ctrl/Cmd+K. The list comes from the family hub at `https://social.bridgewater.digital/api/apps`, fetched with the person's Authelia cookie, so it shows the same apps, favorites and order as the hub. Signed out, the dialog says so and links to sign in.
- Below 900px the bar is wordmark, `Menu` and theme toggle. The links, `Find an app` and the account links fold into that one dropdown, the account under a hairline.
- Every dropdown closes on a click outside it or on Escape, and opening one closes the others. `Header` and `Bridgewater.init()` wire this for any `details` inside `.bw-header`; a server-rendered header needs the same few lines of script.
- Keep the menu to a handful of top-level destinations; the prompt line is the breadcrumb, not the menu.
- With `notifications`, a bell sits before the theme toggle, with a purple unread count and a panel that closes like the other dropdowns (see `Notifications`). It stays in the bar on phones.
- The header starts with a skip link, hidden until Tab focuses it, that jumps to the element with id `main` or else the first `main`. Pass `skip: 'some-id'` to aim it, or `skip: false` to leave it out.

## The apps list

`GET https://social.bridgewater.digital/api/apps` with credentials returns `401` when signed out, or:

```json
{ "favorites": [App], "sections": [{ "title": "Watch & listen", "apps": [App] }] }
```

where an `App` is `{ "name", "url", "description", "icon", "glyph" }`: `icon` is an image URL, `glyph` an emoji the admin chose, and with neither the launcher draws a letter tile. The hub allows credentialed requests from `https://*.bridgewater.digital`, and the Authelia session cookie must be scoped to `bridgewater.digital` for other apps to send it.
