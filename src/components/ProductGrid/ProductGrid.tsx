import { useTranslation } from '../../i18n';
import type { Product } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
  status: 'loading' | 'success' | 'error';
  onRetry: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  /** Active search query, used for the empty-result message. */
  query?: string;
}

export function ProductGrid({
  products,
  status,
  onRetry,
  onAddToCart,
  query = '',
}: ProductGridProps) {
  const { t } = useTranslation();

  if (status === 'loading') {
    return <p className={styles.state}>{t('products.loading')}</p>;
  }

  if (status === 'error') {
    return (
      <div className={styles.state} role="alert">
        <p>{t('products.loadError')}</p>
        <button type="button" className={styles.retry} onClick={onRetry}>
          {t('products.retry')}
        </button>
      </div>
    );
  }

  if (products.length === 0 && query) {
    return <p className={styles.state}>{t('search.noResults', { query })}</p>;
  }

  return (
    <section className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
}
