The Astro components' test site. Not shipped.

```bash
cd test/astro && npm install
npm run preview   # then open /parity/: each Astro component next to its bundle.js twin
npm run check     # astro check, strict
```

`/parity/` renders every Astro component beside the same component built by `bundle.js` and compares their structure: element tags, `bw-` classes and the attributes that carry meaning. It should report every pair as `ok`. The one known difference, the theme toggle (the server cannot know the theme, so the Astro one carries both icons), is excluded. Run it before a release whenever `astro/` or `bundle.js` changes.
