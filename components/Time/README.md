When something happened, as a relative time in mono: "just now", "14 min ago", "in 12 h", "yesterday", then the date past a week. Classes `.bw-ago` (short names `.ago` in `plain.css`) on a `time`; component `Time({ date, live })` and the formatter `ago(date)`.

- The exact time is in `title` and `datetime`.
- Live times update every 30 seconds; pass `live: false` to fix one.
- Pass a full timestamp. A date-only string such as `2026-03-02` is read as UTC midnight.
