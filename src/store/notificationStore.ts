import { create } from 'zustand';
import type { useTranslation } from '../i18n';

type Translate = ReturnType<typeof useTranslation>['t'];

export type NotificationType = 'success' | 'error';

export interface NotificationAction {
  /** Rendered with the current language, so labels follow language changes. */
  label: (t: Translate) => string;
  onClick: () => void;
}

export interface Notification {
  id: number;
  type: NotificationType;
  /** Rendered with the current language, so messages follow language changes. */
  message: (t: Translate) => string;
  action?: NotificationAction;
}

interface NotificationState {
  notifications: Notification[];
  notify: (notification: Omit<Notification, 'id'>) => void;
  dismiss: (id: number) => void;
}

const AUTO_DISMISS_MS = 3000;
const MAX_VISIBLE = 3;
let nextId = 1;

export const useNotificationStore = create<NotificationState>()((set, get) => ({
  notifications: [],
  notify: (notification) => {
    const id = nextId++;
    set((state) => ({
      notifications: [...state.notifications, { ...notification, id }].slice(-MAX_VISIBLE),
    }));
    setTimeout(() => get().dismiss(id), AUTO_DISMISS_MS);
  },
  dismiss: (id) =>
    set((state) => ({ notifications: state.notifications.filter((n) => n.id !== id) })),
}));

export const notify = (notification: Omit<Notification, 'id'>) =>
  useNotificationStore.getState().notify(notification);
