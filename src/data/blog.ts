// Blog settings. Tag labels live in the dictionaries (`blog.tags.<slug>`).
// Imported by src/content.config.ts: keep it free of Astro-only imports.

/** Allowed tag slugs; add the PL and EN label together with a new slug. */
export const blogTags = ['web', 'mobile', 'gamedev', 'guide'] as const;

export type BlogTag = (typeof blogTags)[number];

/** Posts per listing page. */
export const POSTS_PER_PAGE = 12;

/** Path segment of listing pages 2+: /blog/strona/2/, /en/blog/page/2/. */
export const PAGE_SEGMENT = { pl: 'strona', en: 'page' } as const;

/** Posts shown in the home page section. */
export const LATEST_POSTS = 3;
