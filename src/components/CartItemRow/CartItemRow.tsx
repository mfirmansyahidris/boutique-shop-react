import { useTranslation, type TranslationKey } from '../../i18n';
import { useCartStore } from '../../store/cartStore';
import { confirm } from '../../store/confirmStore';
import type { CartItem } from '../../types';
import { formatPrice } from '../../utils/format';
import { QuantityInput } from '../QuantityInput/QuantityInput';
import styles from './CartItemRow.module.css';

interface CartItemRowProps {
  item: CartItem;
}

export function CartItemRow({ item }: CartItemRowProps) {
  const { t } = useTranslation();
  const setQuantity = useCartStore((state) => state.setQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const { product, quantity } = item;
  const name = t(`products.${product.nameKey}` as TranslationKey);

  const confirmRemove = async () => {
    const confirmed = await confirm({
      title: t('cart.removeTitle'),
      message: t('cart.removeMessage', { name }),
      confirmLabel: t('cart.remove'),
      danger: true,
    });
    if (confirmed) removeItem(product.id);
  };

  // Going below 1 (stepper or typing 0) means removal, which needs confirmation.
  const handleQuantityChange = (next: number) =>
    next < 1 ? confirmRemove() : setQuantity(product.id, next);

  return (
    <li className={styles.item}>
      <div className={styles.image} aria-hidden="true">
        {t('products.image')}
      </div>
      <div className={styles.details}>
        <div className={styles.title}>{name}</div>
        <div className={styles.price}>{formatPrice(product.price)}</div>
        <div className={styles.subtotal}>
          {t('cart.subtotal')}: {formatPrice(product.price * quantity)}
        </div>
        <div className={styles.quantity}>
          <QuantityInput value={quantity} min={0} onChange={handleQuantityChange} />
        </div>
      </div>
      <button
        type="button"
        className={styles.remove}
        aria-label={t('cart.remove')}
        title={t('cart.remove')}
        onClick={confirmRemove}
      >
        🗑
      </button>
    </li>
  );
}
