A modal dialog on the native `dialog` element, and `confirm()` for asking before an action. The apps launcher uses the same shell.

`Dialog` takes `title` (or `label` when there is no heading), `role`, `actions`, `close`, `dismiss`, `onClose` and children for the body, and returns the `dialog`, already appended to the body: open it with `showModal()`. Each action is `{ label, value, variant, icon, autofocus, onClick }`; it closes the dialog and leaves its `value` (default: its label) in `returnValue`. Call `e.preventDefault()` in an action's `onClick` to keep the dialog open, for example while a field is invalid.

`confirm({ title, message, confirm, cancel, danger })` resolves `true` only on the confirm button. Cancel, Escape, the close button and the backdrop all resolve `false`, and the dialog removes itself.

```js
if (await Bridgewater.confirm({ title: 'Delete backup?', message: 'The backup and its 12 services will be removed from the NAS. This cannot be undone.', confirm: 'Delete backup' })) {
  await deleteBackup();
}
```

- Use a dialog for a decision that has to be made before going on. Everything else stays on the page.
- The title is the question or the thing: "Delete backup?", "Rename service". The confirm button repeats the verb: "Delete backup", never "OK" or "Yes".
- Say what will happen, with the machine facts in `mono`: "nas-2026-10-17 and its 12 services will be removed". Say when it cannot be undone.
- Actions sit bottom right, the safe choice first and the verb last. Focus starts on Cancel in `confirm()`.
- `role` adds a `rule`-weight top border, as on a panel: `red` for destructive (the default in `confirm()`), `amber` when the action needs attention but destroys nothing (`danger: false`). A plain dialog has no role.
- One dialog at a time. No dialog opens another; the apps shortcut stays off while one is open.
- Escape and a click on the backdrop close it unless `dismiss: false`. Use that only when closing would lose work.
