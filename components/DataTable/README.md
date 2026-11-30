Columns of facts. Classes `.bw-datatable` (short names `.datatable` in `plain.css`) on a `table`; component `DataTable`.

Provide `columns` (`{ key, label, num, mono, sortable, render, sortValue }`) and `rows`, and optionally `rowKey` with `current` (that row is tinted), `sort` (`{ key, dir }`) and `onSort`.

- Hairlines between rows; no stripes and no box. Wrap a wide table in an element with `overflow-x: auto`.
- `num` columns are right-aligned, mono and tabular. Missing values show as a dash.
- Sortable headers are buttons. The sorted one shows a mono arrow and sets `aria-sort`.
