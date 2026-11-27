# Blog content: adding an article (until the Strapi collection exists)

Model and helpers: `src/lib/blog.ts`. Images: see `blog-images.md` (every image 1920 × 1080, WebP).

1. **Images** go in `public/blog/<slug>/`: the feature image plus any body or information images.
2. **Body**: create `src/data/articles/<slug>.ts` exporting a `PostBlock[]`, then register it in
   `src/data/blog-articles.ts`.
3. **Post**: add an entry to `src/data/blog-posts.ts`:
   - `title` is the H1 and the card title; `seoTitle` is the `<title>` when it differs (max 70 characters).
   - `excerpt` is the card summary and the meta description (50–170 characters).
   - `category` must be one of `BLOG_CATEGORIES`; the type check rejects anything else.
   - `image` is the feature image (`src`, `alt`, `width: 1920`, `height: 1080`): header, card and social share.
   - Read time is calculated from the body; do not set `readMinutes` for posts that have one.

## Blocks

| Block | Use for |
|---|---|
| `paragraph` | Body text. `lead: true` on the first paragraph makes it slightly larger. |
| `heading` | `level` 2 (default, listed in the table of contents), 3 or 4. Ids are generated. |
| `list` | Bullets (`ordered: true` for numbers). An item's `lead` renders bold with a colon: "**Scope creep:** …". |
| `table` | `head` plus `rows`; the first cell of each row is the row header. Scrolls sideways on phones. |
| `image` | `kind: 'body'` (photo, screenshot; cropped to 16:9) or `'info'` (infographic; never cropped). Needs `alt`. |
| `note` | The article's "Note:" boxes; holds paragraphs and lists. |
| `faq` | Question and answer pairs; also emitted as FAQPage structured data. |
| `steps`, `quote` | Built-in step graphic and pull quote. |

## Text and links

Text supports `**bold**` and `[label](url)`. Link behaviour:

- External links open in a new tab with `rel="noopener"` and are followed (dofollow).
- Links to this site (`/path` or `https://novara.my/...`) stay in the same tab.
- Options go right after the link: `[label](url){newtab}` forces a new tab, `{nofollow}` adds `rel="nofollow"`,
  `{newtab,nofollow}` does both.
- Strip tracking parameters (`utm_*`, `trk`) and `#:~:text=` fragments from pasted links.
