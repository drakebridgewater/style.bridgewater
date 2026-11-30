Things that happened while you were away: a bell with an unread count, and a panel like the other header dropdowns. Usually passed to `Header` as `notifications`; `Notifications` builds the same on its own.

Provide `items` (`{ text, state, time, unread, href }`), and optionally `href` (the full list), `title`, `empty`, `onMarkAllRead` and `onOpen`. The returned element has `update(items)`.

- The count is purple mono on a square, never a red dot. Over 99 it says `99+`.
- Unread items carry a sig bar. `state` (`ok` | `warn` | `err` | `off`) colors the dot before the text.
- `time` is shown with `Time`, so it stays current.
- Mark all read clears the bar and the count and calls `onMarkAllRead`; saving that is up to the app.
