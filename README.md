# CasaNile website

A single-page static site: plain HTML, CSS and JavaScript, with no build step or dependencies. It can be hosted on Netlify, Vercel, GitHub Pages, Cloudflare Pages or any web server: upload the folder as it is.

```
index.html          all content and SEO metadata
css/styles.css      design system and layout
js/main.js          header, mobile menu, scroll reveals, gallery viewer
assets/img/         logo (transparent PNG), favicon, optimised Zamalek photos
```

## Before going live

1. **Email (placeholder).** `hello@casanile.co` appears in 4 places in `index.html`: mobile menu, contact section (twice) and footer. Search for it and replace it with the real address.
2. **Domain.** Once you have one, change `og:image` in the `<head>` to an absolute URL and add `<meta property="og:url">` and `<link rel="canonical">`.
3. **Process timings** (Within 1 hour, 24 hours, 6–10 weeks…) come from the Client Process & Rates draft. Check you're happy to publish them as commitments.

## Adding projects

Each photo in the Selected work gallery is an `<li class="g …">` inside `<ul class="gallery">`. Export new photos at 1280px wide plus a 720px copy (`name-720.jpg`), then copy an existing item and update the paths, alt text and caption. To add a second project, duplicate the whole `work-head` + `gallery` block.

## Brand system

| Token | Hex | Source |
|---|---|---|
| Cream | `#F8F4E9` | logo background |
| Sand → Gold | `#E5C293 → #D6A263` | "Casa" gradient |
| Brick | `#8A332B` | "Nile" |
| Deep Nile | `#5A221E` | darker brick for the Why section |

Typefaces: Montserrat (the logo's typeface) for UI and body text; Cormorant Garamond for headlines.
