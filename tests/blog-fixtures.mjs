// Builds the site with the test posts (tests/fixtures/blog) into dist-blog/. The real build may have no
// posts, so the blog e2e tests run against this one.
process.env.BLOG_FIXTURES = '1';
const { build } = await import('astro');
await build({});
