import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { blogTags } from './data/blog';
import { blogDir } from './data/blogSource.mjs';

// Blog posts: src/content/blog/pl/ and en/. The entry id is the path without the extension (`pl/<slug>`);
// src/utils/blog.ts derives the URL slug from it. Files starting with `_` are templates: they load (so the
// schema checks them) but are never listed or built.
const blog = defineCollection({
  loader: glob({ base: blogDir, pattern: '**/*.{md,mdx}' }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().max(70),
        description: z.string().max(160),
        lang: z.enum(['pl', 'en']).default('pl'),
        // Pairs the PL and EN versions of a post; enables hreflang and the language switch.
        translationKey: z.string().optional(),
        pubDate: z.coerce.date(),
        updatedDate: z.coerce.date().optional(),
        // Drafts are visible in `astro dev` only: never built, in RSS or in the sitemap.
        draft: z.boolean().default(false),
        // Slugs from src/data/blog.ts.
        tags: z.array(z.enum(blogTags)).default([]),
        heroImage: image().optional(),
        // Required when heroImage is set (refine below).
        heroAlt: z.string().optional(),
        seoTitle: z.string().max(70).optional(),
        seoDescription: z.string().max(160).optional(),
        // Absolute URL, only for a cross-posted article.
        canonical: z.url().optional(),
        noindex: z.boolean().default(false),
      })
      .refine((d) => !d.heroImage || Boolean(d.heroAlt?.trim()), {
        message: 'heroAlt is required with heroImage',
        path: ['heroAlt'],
      }),
});

export const collections = { blog };
