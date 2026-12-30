// RSS feeds: /rss.xml (Polish) and /en/rss.xml. Published posts only; a language without posts has no feed.
import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { useTranslations, type Lang } from '../../i18n';
import { blogPath, getPosts, hasBlog, postPath, rssPath } from '../../utils/blog';

export async function getStaticPaths() {
  const feeds = [{ lang: 'pl' as Lang, param: undefined }, { lang: 'en' as Lang, param: 'en' }];
  const used = await Promise.all(feeds.map(({ lang }) => hasBlog(lang)));
  return feeds.filter((_, i) => used[i]).map(({ lang, param }) => ({ params: { lang: param }, props: { lang } }));
}

export async function GET({ site, props }: APIContext) {
  if (!site) throw new Error('rss.xml: `site` must be set in astro.config.mjs');
  const lang = props.lang as Lang;
  const dictionary = useTranslations(lang);
  const t = dictionary.blog;
  const absolute = (path: string) => new URL(path, site).href;

  return rss({
    title: `${t.title} - ${dictionary.meta.projectTitleSuffix}`,
    description: t.description,
    site: absolute(blogPath(lang)),
    xmlns: { atom: 'http://www.w3.org/2005/Atom' },
    customData: `<language>${lang}</language><atom:link href="${absolute(rssPath(lang))}" rel="self" type="application/rss+xml"/>`,
    items: (await getPosts(lang)).map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: absolute(postPath(post)),
      categories: post.data.tags.map((tag) => t.tags[tag]),
    })),
  });
}
