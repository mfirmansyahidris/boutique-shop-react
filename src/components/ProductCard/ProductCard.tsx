import { memo } from 'react';
import { useTranslation, type TranslationKey } from '../../i18n';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/format';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export const ProductCard = memo(function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { t } = useTranslation();

  return (
    <article className={styles.card}>
      <div className={styles.image} aria-hidden="true">
        {t('products.image')}
      </div>
      <h3 className={styles.title}>{t(`products.${product.nameKey}` as TranslationKey)}</h3>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <button type="button" className={styles.addButton} onClick={() => onAddToCart(product)}>
        {t('products.addToCart')}
      </button>
    </article>
  );
});
