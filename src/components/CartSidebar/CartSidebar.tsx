import { useEffect } from 'react';
import { useTranslation } from '../../i18n';
import { selectTotalItems, selectTotalPrice, useCartStore } from '../../store/cartStore';
import { useConfirmStore } from '../../store/confirmStore';
import { formatPrice } from '../../utils/format';
import { CartItemRow } from '../CartItemRow/CartItemRow';
import styles from './CartSidebar.module.css';

interface CartSidebarProps {
  isCheckingOut: boolean;
  onCheckout: () => void;
}

export function CartSidebar({ isCheckingOut, onCheckout }: CartSidebarProps) {
  const { t } = useTranslation();
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const totalItems = useCartStore(selectTotalItems);
  const totalPrice = useCartStore(selectTotalPrice);
  const onClose = useCartStore((state) => state.close);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      // Escape belongs to the confirm dialog while it is open.
      if (event.key === 'Escape' && !useConfirmStore.getState().request) onClose();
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
          <h2>
            {t('cart.title')}
            {totalItems > 0 && <span className={styles.headerCount}> ({totalItems})</span>}
          </h2>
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
              <CartItemRow key={item.product.id} item={item} />
            ))}
          </ul>
        )}

        <div className={styles.footer}>
          <dl className={styles.summary}>
            <div className={styles.summaryRow}>
              <dt>{t('cart.totalQuantity')}</dt>
              <dd data-testid="cart-total-quantity">{totalItems}</dd>
            </div>
            <div className={`${styles.summaryRow} ${styles.total}`}>
              <dt>{t('cart.total')}</dt>
              <dd>{formatPrice(totalPrice)}</dd>
            </div>
          </dl>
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
