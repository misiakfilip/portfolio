// @ts-check
/**
 * Blog paths the sitemap must leave out, for the sitemap `filter` in astro.config.mjs.
 * The config cannot query the content collection, so this reads the post files' frontmatter: a post with
 * `draft: true` or `noindex: true` is excluded. The URL slug is the file name (src/utils/blog.ts postSlug(),
 * which fails the build on any other shape).
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

/** `key: true` on its own line in the frontmatter block (optional trailing `# comment`). */
const HIDDEN = /^(draft|noindex):[ \t]*true[ \t]*(#.*)?$/m;

/**
 * @param {string} root the posts folder with `pl/` and `en/`, e.g. './src/content/blog'
 * @param {string} base the site base, e.g. '/portfolio'
 * @returns {string[]}
 */
export function excludedBlogPaths(root, base) {
  return [['pl', `${base}/blog/`], ['en', `${base}/en/blog/`]].flatMap(([lang, prefix]) => {
    let names;
    try {
      names = readdirSync(join(root, lang));
    } catch {
      return [];
    }
    return names
      .filter((name) => /\.mdx?$/.test(name))
      .flatMap((name) => {
        const text = readFileSync(join(root, lang, name), 'utf8').replaceAll('\r', '');
        const frontmatter = text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
        return HIDDEN.test(frontmatter) ? [`${prefix}${name.replace(/\.mdx?$/, '')}/`] : [];
      });
  });
}
