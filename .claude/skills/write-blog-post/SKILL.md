---
name: write-blog-post
description: Write or convert a blog post for the portfolio (Polish and/or English) using the content collection schema, draft workflow and SEO checklist. Use when creating or editing files in src/content/blog.
---

# Write a blog post

Read first: `src/content.config.ts` (schema) and `ANTI_SLOP.md` §2 (content and Polish typography).

1. **Start from the template.** Copy `src/content/blog/pl/_szablon-artykulu.md` (or `_szablon-mdx.mdx` if a component is needed) to `src/content/blog/<lang>/<slug>.md`, where `<lang>` is `pl` or `en`. Use a lowercase ASCII slug without diacritics, at most 5–6 words. `tag`, `strona` and `page` are reserved.
2. **Frontmatter:**
   - `title` (≤ 70 characters) and `description` (≤ 160, a concrete summary)
   - `lang` matching the folder, `pubDate`, `draft: true` while writing
   - `tags` from `src/data/blog.ts`; a new tag needs a label in `src/i18n/pl.ts` and `en.ts`
   - `heroImage` plus `heroAlt` (required together); optional `seoTitle` and `seoDescription`
   - `translationKey` when the post exists in both languages
3. **Content:**
   - The H1 comes from the title, so start the body at H2. Keep a logical H2/H3 order.
   - Be specific: real versions, numbers and results. Never invent facts, testimonials or statistics.
   - Polish typography: Polish quotes „…”, no exclamation marks, a non-breaking space after single-letter words (`&nbsp;`).
4. **Images:** next to the post or in `src/assets/blog/`, referenced relatively so `astro:assets` optimises them. Every image has meaningful alt text in the post's language.
5. **Links:** internal links start with `/portfolio/` (English pages with `/portfolio/en/`).
6. **Publish:** set `draft: false` only after the owner approves; a push to `main` deploys. Run `npm run build` and `npm run test:dist`, and confirm the post appears in the list, the feed and the sitemap. A draft must appear in none of them.
7. **Translation:** create the file under the other language folder with the same `translationKey`. A shared file name is allowed only with a shared key.
8. **First published post:** add the blog list and the post to `lighthouserc.json` and the `lighthouse` matrix in `.github/workflows/deploy.yml`.
