import { content, type Locale } from '../data/content';

/**
 * Resolve a dot-path key (e.g. "hero.dashboard.title") from the bilingual
 * content dictionary. Falls back to the key itself when missing.
 */
export function t(key: string, lang: Locale = 'ar'): string {
  const parts = key.split('.');
  let current: unknown = content;

  for (const part of parts) {
    if (current !== null && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      return key;
    }
  }

  if (current !== null && typeof current === 'object' && 'ar' in current && 'en' in current) {
    return (current as Record<Locale, string>)[lang];
  }

  return typeof current === 'string' ? current : key;
}
