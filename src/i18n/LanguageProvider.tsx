import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGUAGES, STORAGE_KEY, detectInitialLanguage, type Language } from './config';
import { LanguageContext } from './LanguageContext';
import { translate, type TranslateParams, type TranslationKey } from './translate';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(detectInitialLanguage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
    document.title = LANGUAGES[language].dictionary.shop.title;
  }, [language]);

  const t = useCallback(
    (key: TranslationKey, params?: TranslateParams) =>
      translate(LANGUAGES[language].dictionary, key, params),
    [language],
  );

  const value = useMemo(() => ({ language, setLanguage, t }), [language, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
