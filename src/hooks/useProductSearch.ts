import { useMemo, useState } from 'react';
import { useTranslation, type TranslationKey } from '../i18n';
import type { Product } from '../types';
import { useDebouncedValue } from './useDebouncedValue';

const SEARCH_DEBOUNCE_MS = 300;

const normalize = (text: string) => text.trim().toLocaleLowerCase();

/**
 * Filters products by their name in the current language. Typing is
 * debounced so the list is filtered once the user pauses, not per keystroke.
 */
export function useProductSearch(products: Product[]) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebouncedValue(query, SEARCH_DEBOUNCE_MS);

  const results = useMemo(() => {
    const needle = normalize(debouncedQuery);
    if (!needle) return products;
    return products.filter((product) =>
      normalize(t(`products.${product.nameKey}` as TranslationKey)).includes(needle),
    );
  }, [products, debouncedQuery, t]);

  return { query, setQuery, debouncedQuery: debouncedQuery.trim(), results };
}
