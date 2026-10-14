A rows list: a column of rows separated by hairlines, each with a name, a mono hostname, an optional count and a status. This is the default container for lists, not cards.

Provide `rows`, an array of `{name, host, state, stateLabel, count, href, tile, icon}`. `href` makes the name a link in `teal`. `tile: true` adds a letter tile in the signature; `icon` (a URL) adds an untinted app icon instead.

- Name in the sans, hostname in mono `comment`, state as a `Status`. On phones the hostname drops to a second line.
- Do not wrap rows in a bordered box or give them backgrounds; the hairlines and space are the structure.
