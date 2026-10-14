A labeled form field: text-like input, `select`, `textarea` or checkbox, with hint and error text, wired with `for`, `id` and `aria-describedby`.

Provide `label`, `type` (`text`, `email`, `password`, `url`, `number`, `select`, `textarea`, `checkbox`), `name`, `value`, `placeholder`, `options` (for select), `hint`, `error`, `mono` (for hostnames and paths), `disabled` and `onInput`. The returned element exposes `.control`.

- The label names the thing: "Display name", not "Enter your display name". Always sentence case.
- Borders are `line-strong` (3:1). An `error` turns the border and message `red`; say what to do, not only what is wrong.
- Use `mono` for hostnames, ports and paths. Disabled is grey, never faded.
