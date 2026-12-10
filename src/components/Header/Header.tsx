import { useTranslation } from '../../i18n';
import { LanguageSwitcher } from '../LanguageSwitcher/LanguageSwitcher';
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
        <LanguageSwitcher />
        <button type="button" className={styles.cartButton} onClick={onCartClick}>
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
