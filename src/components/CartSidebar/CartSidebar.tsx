import { useEffect } from 'react';
import { useTranslation } from '../../i18n';
import type { CartItem } from '../../types';
import { formatPrice } from '../../utils/format';
import { CartItemRow } from '../CartItemRow/CartItemRow';
import styles from './CartSidebar.module.css';

interface CartSidebarProps {
  isOpen: boolean;
  items: CartItem[];
  totalPrice: number;
  isCheckingOut: boolean;
  onClose: () => void;
  onChangeQuantity: (productId: number, delta: number) => void;
  onCheckout: () => void;
}

export function CartSidebar({
  isOpen,
  items,
  totalPrice,
  isCheckingOut,
  onClose,
  onChangeQuantity,
  onCheckout,
}: CartSidebarProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`${styles.backdrop} ${isOpen ? styles.backdropVisible : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}
        aria-label={t('cart.title')}
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className={styles.header}>
          <h2>{t('cart.title')}</h2>
          <button
            type="button"
            className={styles.close}
            aria-label={t('cart.close')}
            onClick={onClose}
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <p className={styles.empty}>{t('cart.empty')}</p>
        ) : (
          <ul className={styles.list}>
            {items.map((item) => (
              <CartItemRow
                key={item.product.id}
                item={item}
                onChangeQuantity={onChangeQuantity}
              />
            ))}
          </ul>
        )}

        <div className={styles.footer}>
          <div className={styles.total}>
            {t('cart.total')}: {formatPrice(totalPrice)}
          </div>
          <button
            type="button"
            className={styles.checkout}
            onClick={onCheckout}
            disabled={items.length === 0 || isCheckingOut}
          >
            {isCheckingOut ? t('cart.processing') : t('cart.checkout')}
          </button>
        </div>
      </aside>
    </>
  );
}
