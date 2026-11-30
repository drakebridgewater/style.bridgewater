What a list or panel shows when it has nothing, is waiting, or failed. Classes `.bw-state`, `.bw-waiting`, `.bw-skeleton` (short names `.state`, `.waiting`, `.skeleton` in `plain.css`).

`State({ kind, title, message, action, actions, rows })` with `kind` `empty` (default), `loading` or `error`.

- Say the state, then what to do: "No backups yet. The first one runs tonight at 02:00."
- Loading has no spinner. It shows a mono line ("Checking nas") and the shape of the rows (`rows`, default 3).
- An error says what failed and when it last worked, with Retry as a quiet button.
