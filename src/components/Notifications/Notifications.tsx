import { useTranslation } from '../../i18n';
import { useNotificationStore } from '../../store/notificationStore';
import styles from './Notifications.module.css';

export function Notifications() {
  const { t } = useTranslation();
  const notifications = useNotificationStore((state) => state.notifications);
  const dismiss = useNotificationStore((state) => state.dismiss);

  return (
    <div className={styles.region} role="status" aria-live="polite">
      {notifications.map(({ id, type, message, action }) => (
        <div key={id} className={`${styles.notification} ${styles[type]}`}>
          <span className={styles.icon} aria-hidden="true">
            {type === 'success' ? '✓' : '!'}
          </span>
          <span className={styles.message}>{message(t)}</span>
          {action && (
            <button
              type="button"
              className={styles.action}
              onClick={() => {
                action.onClick();
                dismiss(id);
              }}
            >
              {action.label(t)}
            </button>
          )}
          <button
            type="button"
            className={styles.dismiss}
            aria-label={t('notification.dismiss')}
            onClick={() => dismiss(id)}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
