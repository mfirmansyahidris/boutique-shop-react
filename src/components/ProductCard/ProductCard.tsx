import { memo, useState } from 'react';
import { useTranslation, type TranslationKey } from '../../i18n';
import type { Product } from '../../types';
import { formatPrice } from '../../utils/format';
import { QuantityInput } from '../QuantityInput/QuantityInput';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
}

export const ProductCard = memo(function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const { t } = useTranslation();
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setQuantity(1);
  };

  return (
    <article className={styles.card}>
      <div className={styles.image} aria-hidden="true">
        {t('products.image')}
      </div>
      <h3 className={styles.title}>{t(`products.${product.nameKey}` as TranslationKey)}</h3>
      <p className={styles.price}>{formatPrice(product.price)}</p>
      <div className={styles.actions}>
        <QuantityInput value={quantity} onChange={(next) => setQuantity(Math.max(next, 1))} />
        <button type="button" className={styles.addButton} onClick={handleAdd}>
          {t('products.addToCart')}
        </button>
      </div>
    </article>
  );
});
