import { useState, type KeyboardEvent } from 'react';
import { useTranslation } from '../../i18n';
import { MAX_QUANTITY } from '../../store/cartStore';
import styles from './QuantityInput.module.css';

interface QuantityInputProps {
  value: number;
  /** Called with the new quantity; may be below `min` when the user steps or types down past it. */
  onChange: (quantity: number) => void;
  min?: number;
  max?: number;
  label?: string;
}

/** Stepper with a typeable field so the quantity can change by any amount, not just ±1. */
export function QuantityInput({
  value,
  onChange,
  min = 1,
  max = MAX_QUANTITY,
  label,
}: QuantityInputProps) {
  const { t } = useTranslation();
  // Text being typed; null when the field shows the committed value.
  const [draft, setDraft] = useState<string | null>(null);

  const commit = () => {
    if (draft === null) return;
    const parsed = Number.parseInt(draft, 10);
    setDraft(null);
    if (Number.isNaN(parsed) || parsed === value) return;
    onChange(Math.min(Math.max(parsed, 0), max));
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') event.currentTarget.blur();
    if (event.key === 'Escape') {
      event.stopPropagation();
      setDraft(null);
    }
  };

  return (
    <div className={styles.wrapper} role="group" aria-label={label ?? t('cart.quantity')}>
      <button
        type="button"
        className={styles.button}
        aria-label={t('cart.decrease')}
        onClick={() => onChange(value - 1)}
        disabled={value - 1 < min && min > 0}
      >
        −
      </button>
      <input
        className={styles.input}
        type="number"
        inputMode="numeric"
        min={min}
        max={max}
        aria-label={label ?? t('cart.quantity')}
        value={draft ?? value}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        onFocus={(event) => event.target.select()}
      />
      <button
        type="button"
        className={styles.button}
        aria-label={t('cart.increase')}
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
      >
        +
      </button>
    </div>
  );
}
