import { getCollection, type CollectionEntry } from 'astro:content';
import { getTimestamp } from './date';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(options?: { sort?: boolean }): Promise<BlogPost[]> {
  const shouldSort = options?.sort ?? true;
  const posts = (await getCollection('blog')).filter((p) => p.data.status === 'publish');

  if (!shouldSort) {
    return posts;
  }

  return posts.sort((a, b) => getTimestamp(b.data.date) - getTimestamp(a.data.date));
}
