import { useTranslation } from '../../i18n';
import styles from './Header.module.css';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
}

export function Header({ cartCount, onCartClick }: HeaderProps) {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{t('shop.title')}</h1>
      <div className={styles.actions}>
        <button type="button" className={styles.cartButton} onClick={onCartClick}>
          🛒 {t('cart.button')}
          <span className={styles.cartCount} aria-live="polite">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
