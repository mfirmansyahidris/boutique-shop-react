import { LANGUAGES, useTranslation, type Language } from '../../i18n';
import styles from './LanguageSwitcher.module.css';

const OPTIONS = Object.entries(LANGUAGES) as [Language, (typeof LANGUAGES)[Language]][];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useTranslation();

  return (
    <label className={styles.switcher}>
      <span aria-hidden="true">🌐</span>
      <span className={styles.visuallyHidden}>{t('language.label')}</span>
      <select
        className={styles.select}
        value={language}
        onChange={(event) => setLanguage(event.target.value as Language)}
      >
        {OPTIONS.map(([code, { label }]) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select>
    </label>
  );
}
