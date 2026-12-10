import zhTW from './locales/zh-TW';
import { translate, type TranslateParams, type TranslationKey } from './translate';

// Single-locale helper; replaced by a language context when more locales are added.
export function useTranslation() {
  const t = (key: TranslationKey, params?: TranslateParams) => translate(zhTW, key, params);
  return { t };
}

export type { TranslationKey };
