import { createContext } from 'react';
import type { Language } from './config';
import type { TranslateParams, TranslationKey } from './translate';

export interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, params?: TranslateParams) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
