import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCollection } from 'astro:content';
import { getTimestamp } from '../utils/date';

const DEFAULT_OGP_PATH = '/images/ogp-default.png';

function toAbsoluteUrl(pathOrUrl: string, origin: string, basePath: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  const normalized = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  const withBasePath =
    basePath && !normalized.startsWith(`${basePath}/`) ? `${basePath}${normalized}` : normalized;
  return new URL(withBasePath, `${origin}/`).toString();
}

// function getTimestamp(dateVal: unknown): number {
//   if (!dateVal) return 0;
//   const normalized =
//     typeof dateVal === 'string' ? dateVal.replace(/-/g, '/') : (dateVal as Date | number);
//   const time = new Date(normalized).valueOf();
//   return Number.isNaN(time) ? 0 : time;
// }

function stripMarkdown(text: string): string {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`[^`]*`/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_~-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const MAX_ITEMS = 50;

export async function GET(context: APIContext) {
  const posts = (await getCollection('blog'))
    .filter((post) => post.data.status === 'publish')
    .sort((a, b) => getTimestamp(b.data.date) - getTimestamp(a.data.date))
    .slice(0, MAX_ITEMS);

  const siteUrl = context.site ?? new URL('https://kikuko.info');
  const origin = siteUrl.toString().replace(/\/+$/, '');
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const feedUrl = `${origin}${basePath}/rss.xml`;
  const thumbnailUrl = toAbsoluteUrl(DEFAULT_OGP_PATH, origin, basePath);

  return rss({
    title: '喜久子教室 草月/京都きもの専門学院',
    description: 'いつでも、どこでも、だれにでも、どのような素材を使ってもいけられるのが草月流',
    site: siteUrl,
    xmlns: {
      atom: 'http://www.w3.org/2005/Atom',
      media: 'http://search.yahoo.com/mrss/',
    },
    customData: [
      '<language>ja</language>',
      `<atom:link href="${feedUrl}" rel="self" type="application/rss+xml" />`,
    ].join('\n'),
    items: posts.map((post) => {
      const slug = post.data.slug ?? post.id;
      const rawPath = `/sogetsu/${slug}/`;
      const normalizedPath = rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
      const fullPath =
        basePath && !normalizedPath.startsWith(`${basePath}/`)
          ? `${basePath}${normalizedPath}`
          : normalizedPath;

      const plainText = stripMarkdown(post.body ?? '');
      const description = plainText.slice(0, 140);

      return {
        title: post.data.title,
        pubDate: new Date(post.data.date),
        description,
        link: fullPath,
        customData: `<media:thumbnail url="${thumbnailUrl}" />`,
      };
    }),
  });
}
