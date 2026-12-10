import en from './locales/en';
import id from './locales/id';
import zhTW, { type Dictionary } from './locales/zh-TW';

export const LANGUAGES = {
  'zh-TW': { label: '繁體中文', dictionary: zhTW },
  en: { label: 'English', dictionary: en },
  id: { label: 'Bahasa Indonesia', dictionary: id },
} as const satisfies Record<string, { label: string; dictionary: Dictionary }>;

export type Language = keyof typeof LANGUAGES;

export const DEFAULT_LANGUAGE: Language = 'zh-TW';
export const STORAGE_KEY = 'app.language';

export const isLanguage = (value: unknown): value is Language =>
  typeof value === 'string' && value in LANGUAGES;

/** Stored choice first, then the browser language, then the default. */
export function detectInitialLanguage(): Language {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (isLanguage(stored)) return stored;

  for (const browserLang of navigator.languages ?? [navigator.language]) {
    if (isLanguage(browserLang)) return browserLang;
    const base = browserLang.split('-')[0];
    if (base === 'zh') return 'zh-TW';
    if (isLanguage(base)) return base;
  }
  return DEFAULT_LANGUAGE;
}
