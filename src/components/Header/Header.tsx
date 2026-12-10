import { useTranslation } from '../../i18n';
import { selectTotalItems, useCartStore } from '../../store/cartStore';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
import styles from './Header.module.css';

export function Header() {
  const { t } = useTranslation();
  const cartCount = useCartStore(selectTotalItems);
  const toggleCart = useCartStore((state) => state.toggle);

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{t('shop.title')}</h1>
      <div className={styles.actions}>
        <LanguageSwitcher />
        <button type="button" className={styles.cartButton} onClick={toggleCart}>
          🛒 {t('cart.button')}
          {cartCount > 0 && (
            <span className={styles.cartCount} aria-live="polite">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
