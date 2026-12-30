// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import mdx from "@astrojs/mdx";
import { excludedBlogPaths } from "./integrations/blog-sitemap.mjs";
import { blogDir, blogFixtures } from "./src/data/blogSource.mjs";

// Blog posts the sitemap must not list (drafts and `noindex`).
const hiddenPosts = new Set(excludedBlogPaths(blogDir, '/portfolio'));

// https://astro.build/config
export default defineConfig({
  site: 'https://misiakfilip.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',

  // BLOG_FIXTURES=1 builds the test posts into their own folders (tests/blog-fixtures.mjs).
  ...(blogFixtures && { outDir: './dist-blog', cacheDir: './node_modules/.astro-blog' }),

  // Prism marks code tokens with classes, so their colours come from the tokens in global.css.
  markdown: { syntaxHighlight: 'prism' },

  // File-based routing: PL at /, EN under /en/ (see src/i18n/index.ts for the decision).
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  
  // Single small stylesheet: inline it to remove a render-blocking request.
  build: { inlineStylesheets: 'always' },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [mdx(), react(), sitemap({
    filter: (page) => {
      const { pathname } = new URL(page);
      // Tag listings are thin, noindex pages.
      return !/\/404\/?$/.test(pathname) && !pathname.includes('/blog/tag/') && !hiddenPosts.has(pathname);
    },
    i18n: { defaultLocale: 'pl', locales: { pl: 'pl-PL', en: 'en-US' } },
  })],
});