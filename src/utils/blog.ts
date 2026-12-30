// Blog queries and paths. Pages, the RSS feed, the navigation and the home page use these, so the draft
// rule, the sort order and the URL shapes are defined once.
//   /blog/                    listing, page 1      /blog/strona/<n>/              listing, page n
//   /blog/<slug>/             post                 /blog/tag/<tag>/ (+ strona/<n>/) tag listing (noindex)
// English: the same under /en/, with `page` instead of `strona`.
import { type CollectionEntry, getCollection } from 'astro:content';
import { type BlogTag, blogTags, PAGE_SEGMENT, POSTS_PER_PAGE } from '../data/blog';
import { localizedPath, otherLang, type Lang } from '../i18n';

export type BlogPost = CollectionEntry<'blog'>;

/** Slugs that would collide with the listing and tag routes under /blog/. */
const RESERVED_SLUGS = new Set<string>([...Object.values(PAGE_SEGMENT), 'tag']);
/** integrations/blog-sitemap.mjs reads file names: keep the two in step. */
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const fileName = (post: BlogPost) => post.id.split('/').pop() ?? '';

/** URL slug: the file name. Fails the build on a slug that is not lowercase ASCII or that is reserved. */
export function postSlug(post: BlogPost): string {
  const slug = fileName(post);
  if (!SLUG.test(slug)) throw new Error(`blog: "${post.id}": use a lowercase ASCII file name (a-z, 0-9, -)`);
  if (RESERVED_SLUGS.has(slug)) throw new Error(`blog: "${post.id}": the slug "${slug}" is reserved`);
  return slug;
}

/** Fails the build on mistakes that would give wrong language links or a wrongly paired sitemap. */
function validate(posts: BlogPost[]): void {
  const keys = new Set<string>();
  const slugs = new Map<string, BlogPost>();
  for (const post of posts) {
    const { lang, translationKey } = post.data;
    if (!post.id.startsWith(`${lang}/`)) throw new Error(`blog: "${post.id}": folder and \`lang: ${lang}\` disagree`);
    if (translationKey) {
      const key = `${lang}:${translationKey}`;
      if (keys.has(key)) throw new Error(`blog: "${post.id}": translationKey "${translationKey}" used twice in "${lang}"`);
      keys.add(key);
    }
    const slug = postSlug(post);
    const twin = slugs.get(slug);
    if (twin && (!translationKey || twin.data.translationKey !== translationKey)) {
      throw new Error(`blog: "${post.id}" and "${twin.id}" share a slug: give both the same translationKey or rename one`);
    }
    slugs.set(slug, post);
  }
}

/** Published posts in a language, newest first. Drafts show in `astro dev` only. */
export async function getPosts(lang: Lang): Promise<BlogPost[]> {
  const all = await getCollection('blog', (post) => !fileName(post).startsWith('_'));
  validate(all);
  return all
    .filter((post) => post.data.lang === lang && (import.meta.env.DEV || !post.data.draft))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** A language without published posts gets no blog pages, feed, navigation link or home section. */
export async function hasBlog(lang: Lang): Promise<boolean> {
  return (await getPosts(lang)).length > 0;
}

/** The published version of a post in the other language. */
export async function getTranslation(post: BlogPost): Promise<BlogPost | undefined> {
  const { translationKey, lang } = post.data;
  if (!translationKey) return undefined;
  return (await getPosts(otherLang(lang))).find((p) => p.data.translationKey === translationKey);
}

export const isPostIndexable = (post: BlogPost): boolean => !post.data.noindex && !post.data.draft;

/** Language-neutral routes (hreflang, `localizedPath`). */
export const BLOG_ROUTE = '/blog/';
export const postRoute = (post: BlogPost): string => `${BLOG_ROUTE}${postSlug(post)}/`;

export const blogPath = (lang: Lang): string => localizedPath(lang, BLOG_ROUTE);
export const postPath = (post: BlogPost): string => localizedPath(post.data.lang, postRoute(post));
export const tagPath = (lang: Lang, tag: BlogTag): string => `${blogPath(lang)}tag/${tag}/`;
export const rssPath = (lang: Lang): string => localizedPath(lang, '/rss.xml');

/** Language-switch target from a blog page without a translation: the other blog, else the other home page. */
export async function otherBlogHref(lang: Lang): Promise<string> {
  const other = otherLang(lang);
  return (await hasBlog(other)) ? blogPath(other) : localizedPath(other);
}

export interface ListingPage {
  posts: BlogPost[];
  current: number;
  total: number;
  prevHref?: string;
  nextHref?: string;
}

/**
 * Static paths of a paginated listing (`[...page]` route): page 1 at the base path (param undefined),
 * page n at `strona/<n>` (PL) or `page/<n>` (EN). An empty list has no pages.
 */
function listingPaths<P extends object>(lang: Lang, posts: BlogPost[], base: string, extra: P) {
  const segment = PAGE_SEGMENT[lang];
  const href = (n: number) => (n === 1 ? base : `${base}${segment}/${n}/`);
  const total = Math.ceil(posts.length / POSTS_PER_PAGE);
  return Array.from({ length: total }, (_, i) => {
    const current = i + 1;
    const page: ListingPage = {
      posts: posts.slice(i * POSTS_PER_PAGE, current * POSTS_PER_PAGE),
      current,
      total,
      prevHref: current > 1 ? href(current - 1) : undefined,
      nextHref: current < total ? href(current + 1) : undefined,
    };
    return {
      params: { ...extra, page: current === 1 ? undefined : `${segment}/${current}` },
      props: { page },
    };
  });
}

export async function listPaths(lang: Lang) {
  return listingPaths(lang, await getPosts(lang), blogPath(lang), {});
}

/** Only tags used by a published post get a page. */
export async function tagPaths(lang: Lang) {
  const posts = await getPosts(lang);
  return blogTags.flatMap((tag) =>
    listingPaths(lang, posts.filter((post) => post.data.tags.includes(tag)), tagPath(lang, tag), { tag }),
  );
}

export async function postPaths(lang: Lang) {
  return (await getPosts(lang)).map((post) => ({ params: { slug: postSlug(post) }, props: { post } }));
}
