// 使用例
// import { withBase } from '../utils/url';
//
// <img src={withBase('/images/logo.png')} alt="Logo" />

export function withBase(path: string): string {
  if (/^(https?:)?\/\//i.test(path)) {
    return path;
  }

  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, '')}`;
}
