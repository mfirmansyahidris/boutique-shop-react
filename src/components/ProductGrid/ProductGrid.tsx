import { useTranslation } from '../../i18n';
import type { Product } from '../../types';
import { ProductCard } from '../ProductCard/ProductCard';
import styles from './ProductGrid.module.css';

interface ProductGridProps {
  products: Product[];
  status: 'loading' | 'success' | 'error';
  onRetry: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductGrid({ products, status, onRetry, onAddToCart }: ProductGridProps) {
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

  return (
    <section className={styles.grid}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
}
