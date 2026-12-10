import { useTranslation, type TranslationKey } from '../../i18n';
import { useCartStore } from '../../store/cartStore';
import type { CartItem } from '../../types';
import { formatPrice } from '../../utils/format';
import styles from './CartItemRow.module.css';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { t } = useTranslation();
  const changeQuantity = useCartStore((state) => state.changeQuantity);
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
            onClick={() => changeQuantity(product.id, -1)}
          >
            −
          </button>
          <span className={styles.quantityValue}>{quantity}</span>
          <button
            type="button"
            className={styles.quantityButton}
            aria-label={t('cart.increase')}
            onClick={() => changeQuantity(product.id, 1)}
          >
            +
          </button>
        </div>
      </div>
    </li>
  );
}
