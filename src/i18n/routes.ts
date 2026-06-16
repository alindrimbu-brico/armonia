import type { Lang } from '../data/content';

/** Localised path to a single letter's reading page. */
export function letterPath(n: string, lang: Lang): string {
  return lang === 'ro' ? `/scrisoare/${n}` : `/letter/${n}`;
}
