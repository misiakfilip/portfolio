// @ts-check
// Where blog posts are read from. Plain .mjs: astro.config.mjs and src/content.config.ts both import it.
// BLOG_FIXTURES=1 swaps in the test posts (tests/fixtures/blog) for the blog e2e tests.
export const blogFixtures = process.env.BLOG_FIXTURES === '1';
export const blogDir = blogFixtures ? './tests/fixtures/blog' : './src/content/blog';
