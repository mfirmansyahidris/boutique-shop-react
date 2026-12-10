import { useTranslation, type TranslationKey } from '../../i18n';
import type { CartItem } from '../../types';
import { formatPrice } from '../../utils/format';
import styles from './CartItemRow.module.css';

interface CartItemRowProps {
  item: CartItem;
  onChangeQuantity: (productId: number, delta: number) => void;
}

export function CartItemRow({ item, onChangeQuantity }: CartItemRowProps) {
  const { t } = useTranslation();
  const { product, quantity } = item;

  return (
    <li className={styles.item}>
      <div className={styles.image} aria-hidden="true">
        {t('products.image')}
      </div>
      <div className={styles.details}>
        <div className={styles.title}>{t(`products.${product.nameKey}` as TranslationKey)}</div>
        <div className={styles.price}>{formatPrice(product.price)}</div>
        <div className={styles.quantity}>
          <button
            type="button"
            className={styles.quantityButton}
            aria-label={t('cart.decrease')}
            onClick={() => onChangeQuantity(product.id, -1)}
          >
            −
          </button>
          <span className={styles.quantityValue}>{quantity}</span>
          <button
            type="button"
            className={styles.quantityButton}
            aria-label={t('cart.increase')}
            onClick={() => onChangeQuantity(product.id, 1)}
          >
            +
          </button>
        </div>
      </div>
    </li>
  );
}
