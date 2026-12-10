import type { Dictionary } from './locales/zh-TW';

type Join<K extends string, P extends string> = `${K}.${P}`;
type Paths<T> = {
  [K in keyof T & string]: T[K] extends string ? K : Join<K, Paths<T[K]>>;
}[keyof T & string];

export type TranslationKey = Paths<Dictionary>;
export type TranslateParams = Record<string, string | number>;

/** Resolves a dotted key in a dictionary and fills `{placeholder}` params. */
export function translate(dict: Dictionary, key: TranslationKey, params?: TranslateParams): string {
  const value = key
    .split('.')
    .reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], dict);
  if (typeof value !== 'string') return key;
  if (!params) return value;
  return value.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}
