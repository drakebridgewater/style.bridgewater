A person: a photo, or their initials. Classes `.bw-avatar`, `.bw-avatar-stack` (short names `.avatar`, `.avatar-stack` in `plain.css`); components `Avatar({ name, src, size })` and `Avatars({ people, max, size })`.

- Round, so it never reads as an app tile (square, sig-fill). Neutral ground; the signature is not used.
- Sizes: `sm` 24px, default 32px, `lg` 48px.
- `Avatars` stacks a few people and folds the rest into `+N`. Its group label lists every name.
