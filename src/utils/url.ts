// src/utils/url.ts
export function withBase(path: string): string {
  if (/^(https?:)?\/\//i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  return `${base}${path.replace(/^\/+/, '')}`;
}

export function getCategoryUrl(slug: string): string {
  if (slug === 'sogetsu' || slug === 'tenjikai') {
    return withBase(`/${slug}/`);
  }
  return withBase(`/sogetsu/${slug}/`);
}
