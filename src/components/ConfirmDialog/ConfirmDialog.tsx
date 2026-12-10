import { useEffect, useRef } from 'react';
import { useTranslation } from '../../i18n';
import { useConfirmStore } from '../../store/confirmStore';
import styles from './ConfirmDialog.module.css';

/** Single app-wide confirmation dialog driven by `confirm()` from confirmStore. */
export function ConfirmDialog() {
  const { t } = useTranslation();
  const request = useConfirmStore((state) => state.request);
  const settle = useConfirmStore((state) => state.settle);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (request && !dialog.open) dialog.showModal();
    if (!request && dialog.open) dialog.close();
  }, [request]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="confirm-title"
      aria-describedby="confirm-message"
      // Escape key and backdrop clicks count as "cancel".
      onCancel={(event) => {
        event.preventDefault();
        settle(false);
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) settle(false);
      }}
    >
      {request && (
        <div className={styles.body}>
          <h2 id="confirm-title" className={styles.title}>
            {request.title}
          </h2>
          <p id="confirm-message" className={styles.message}>
            {request.message}
          </p>
          <div className={styles.actions}>
            <button type="button" className={styles.cancel} onClick={() => settle(false)}>
              {t('dialog.cancel')}
            </button>
            <button
              type="button"
              className={request.danger ? styles.danger : styles.confirm}
              onClick={() => settle(true)}
              autoFocus
            >
              {request.confirmLabel ?? t('dialog.confirm')}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
