# Rules and reasoning

Why each rule exists, so a new site can bend the system without breaking it.

## Color means something

Each hue is one role: teal is where you can navigate, green is what is public or healthy, orange is what is broken, red is what is destructive or wrong. A reader learns this once and it holds on every site, so a color used only to look nice would teach the wrong thing. If a color has no meaning it is `ink` or grey.

Each role comes in two strengths. The role color is safe for text. `*-bright`, `amber` and `pink` are for fills only (pink has `pink-text` as its text-safe strength), because brightening a hue enough to glow pushes it under 4.5:1 on a light page. Naming the two strengths in the tokens keeps the fix from being rediscovered per site.

## Rules, not boxes

A page of bordered white cards says every item is equally important and equally separate. Hairlines and space group things by what they are; a tinted panel is then rare enough to mean "this one thing". That is also why there are no shadows: depth is not information here.

## Words in sans, machine facts in mono

Hostnames, counts, states and the prompt are things you could copy into a terminal; setting them in Fira Code says so and aligns columns of them. Paragraphs stay in the sans, because mono paragraphs are slow to read. Fira Sans and Fira Code share proportions, so a mono hostname inside a sentence does not jump.

## One signature per site

A reader who lands on a sibling site should know which one in a glance and know it is the same family. One hue carries that, in five places only: strip, wordmark dot, prompt path, panels and primary button. Everything else stays in the shared roles, which is why sites cannot drift apart.

## The prompt line

`user@app:~/place` is a breadcrumb and a who-am-I in one line, and it suits an audience of self-hosters. It also gives every page one predictable place for the signed-in user and two predictable ways out: the user name goes home to the family hub, the app name goes to the top of the app you are in. Both the app and the path are read off the URL, never written by hand: a prompt that can say anything drifts from site to site, and one that is the URL cannot.

## Dark is its own theme

The dark theme is a deep teal-black ground with each role brightened, like an editor theme, so roles keep their meaning. Light mode inverted would turn ink into a glaring white and tints into muddy grey. Fill buttons take dark text in dark mode because a bright fill with white text fails contrast.

## The mark

The mountain is Mt. Hood, the view that defines Portland, drawn as one line. The ridge is Hood's real profile, the same silhouette as the skyline (the upper mountain, stretched taller so it holds at small sizes), with its shoulder on the left and the long clean slope on the right. The summit is a solid dot, the same solder point that stands for the dot in the wordmark. In the logo a trace runs from that solder point to the summit and to the open dot of each `i`, so the name reads as a small board: one joint, three connections. The Y of trace starts at the summit dot, so the mountain is wired from its top, and it stays clear of the slopes. It is a circuit and a river fork at once: bridge, water, wire. It is built from the same primitives as the icons: 1.75 to 3 unit strokes, round joins, a dot, a ring. Geometric, so it survives at 16px as just the ridge and summit.

## Accessibility measured, not asserted

Text colors hold at least 4.5:1 on `page`, `panel` and every `*-tint` in both themes; the worst light pair is `amber-text` on `purple-tint` at 4.55:1, which is why tints are capped at 6%. Marks (field borders, focus rings, dots) hold 3:1; field borders use `line-strong` for that. Disabled is grey, never faded, since opacity drops text under 4.5:1.

## Known gaps

- Pink is split like amber: `pink` (`#e0457b`, 3.8:1 on the light page) is fill and mark only; `pink-text` (`#c4285f`, 5.3:1 on page, 4.95:1 on panel and tint, 5.5:1 under white text) carries words, the prompt path and the primary button. A pink site's strip and wordmark dot stay `pink`.
- `amber` (`#d99a00`) is 2.4:1 on the light page, so it is only ever a fill under ink text; a lone amber mark uses `amber-text`.
- Fonts load from Google Fonts here for preview; self-host the woff2 files on the real sites.
