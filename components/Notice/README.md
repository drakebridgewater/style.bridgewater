What happened after you did something. `Notice` sits next to the control that caused it; `toast()` shows the same at the foot of the page, for actions with no nearby place. Classes `.bw-notice`, `.bw-toasts`, `.bw-toast` (short names `.notice`, `.toasts`, `.toast` in `plain.css`).

`Notice({ role, message })`: `role` is `ok` (default, a green check) or `err` (an err alert icon).

`toast({ message, role, action, timeout, onClose })` returns `{ el, close }`. A string is shorthand for `{ message }`.

- Say what happened in a few words, with a full stop: "Saved." "Restart failed. exit 1".
- A toast leaves after 5 seconds, paused while hovered or focused. Errors stay until dismissed.
- At most one action, such as Undo or Retry. It closes the toast after it runs.
- Notices and toasts are live regions (`status`, or `alert` for errors), so screen readers announce them.
