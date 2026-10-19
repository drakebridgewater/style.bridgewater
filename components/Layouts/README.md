Five page layouts cover every self-hosted app: home, list, detail, settings and focus. They are CSS only. Build the page from these classes and the components inside them.

Every page has the same frame: `body.bw-page`, the `Header`, `main.bw-main.bw-container`, and a `footer.bw-footer`. Breakpoints: phone under 560px, tablet 560 to 899px, desktop from 900px, where the header folds into `Menu`.

```html
<body class="bw-page">
  <!-- Header -->
  <main class="bw-main bw-container">
    <div class="bw-pagehead">
      <div class="bw-pagehead__text"><h1>Services</h1><p class="bw-pagehead__meta"><span class="bw-mono">12 services</span> · 1 down</p></div>
      <div class="bw-pagehead__actions"><!-- secondary, then primary --></div>
    </div>
    <!-- Rows, a table, or sections -->
  </main>
  <footer class="bw-footer"><div class="bw-container"><span>omega.bridgewater.digital · v2.4.1</span><a href="https://bridgewater.digital">bridgewater.digital</a></div></footer>
</body>
```

## The five layouts

- **Home** (`.bw-hero`, `.bw-apps`, `.bw-page__skyline`): a hub or landing page. `.bw-display` once, a lede, then the app grid in hairline rows (`.bw-apps` > `li` > `a` with an `AppTile`, `.bw-apps__name`, `.bw-apps__desc`), numbered sections, and the `Skyline` at the foot. There is no page head here. This is the only layout with the skyline.
- **List** (`.bw-pagehead` then `Rows` or a `table`): an index of things. The page head holds the one `h1`, a meta line with the counts in `mono`, and the actions, with the primary last. On phones the actions fill the width under the title.
- **Detail** (`.bw-pagehead`, `.bw-split`, `.bw-facts`): one thing. The same page head, then a main column (at most one `Panel`, numbered `.bw-section`s) and a 300px side column with a `dl.bw-facts` of machine facts. The side column drops below the main one under 900px.
- **Settings** (`.bw-settings`, `.bw-subnav`, `.bw-form`, `.bw-form__actions`): forms grouped by section. On desktop a sticky section nav sits on the left, with `aria-current="page"` on the current link. On phones it becomes a scrolling row of links under the title. The form is at most 560px wide, and its actions sit under a hairline: Cancel, then Save.
- **Focus** (`.bw-focus`, `.bw-focus__lede`, `.bw-focus__actions`): one task, like sign in, a first run or an error. A 440px column with no side nav and the actions stacked full width.

## Rules

- One `h1` per page, in the page head (or `.bw-display` on home). Sections are `h2` with a `.bw-secnum` before them, in a `.bw-section__head` that can hold a count or a link on the right.
- Space separates sections (`space-7`), hairlines separate rows. No cards around sections.
- The page head carries the page's actions, up to three. Row actions belong to the row. Only the form's own Save goes at the foot of a form.
- The footer is one hairline with the host and version in `mono-small` and a link home. Nothing else goes in it.
