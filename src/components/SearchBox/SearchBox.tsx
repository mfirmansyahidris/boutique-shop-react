import { useTranslation } from '../../i18n';
import styles from './SearchBox.module.css';

interface SearchBoxProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBox({ value, onChange }: SearchBoxProps) {
  const { t } = useTranslation();

  return (
    <div className={styles.searchBox} role="search">
      <span className={styles.icon} aria-hidden="true">
        🔍
      </span>
      <input
        type="search"
        className={styles.input}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t('search.placeholder')}
        aria-label={t('search.label')}
      />
      {value && (
        <button
          type="button"
          className={styles.clear}
          aria-label={t('search.clear')}
          onClick={() => onChange('')}
        >
          ×
        </button>
      )}
    </div>
  );
}
