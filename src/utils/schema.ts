// schema.org JSON-LD builders, rendered by SeoHead (`jsonLd` prop).
import { config } from '../config';
import { localizedPath, type Lang } from '../i18n';

type Thing = Record<string, unknown>;

export interface Crumb {
  name: string;
  /** Base-aware site path. */
  path: string;
}

export function breadcrumbList(site: URL, crumbs: readonly Crumb[]): Thing {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: new URL(crumb.path, site).href,
    })),
  };
}

export function blogPosting(
  site: URL,
  post: {
    title: string;
    description: string;
    path: string;
    lang: Lang;
    pubDate: Date;
    updatedDate?: Date;
    image?: string;
    keywords?: readonly string[];
  },
): Thing {
  const url = new URL(post.path, site).href;
  const author = { '@type': 'Person', name: config.name, url: new URL(localizedPath(post.lang), site).href };
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    inLanguage: post.lang,
    datePublished: post.pubDate.toISOString(),
    dateModified: (post.updatedDate ?? post.pubDate).toISOString(),
    ...(post.image && { image: new URL(post.image, site).href }),
    ...(post.keywords?.length && { keywords: post.keywords.join(', ') }),
    author,
    publisher: author,
  };
}
