import { create } from 'zustand';

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  /** Styles the confirm button as destructive (e.g. removing an item). */
  danger?: boolean;
}

interface ConfirmState {
  request: (ConfirmOptions & { resolve: (confirmed: boolean) => void }) | null;
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  settle: (confirmed: boolean) => void;
}

export const useConfirmStore = create<ConfirmState>()((set, get) => ({
  request: null,
  confirm: (options) =>
    new Promise<boolean>((resolve) => {
      get().request?.resolve(false); // a newer request supersedes a pending one
      set({ request: { ...options, resolve } });
    }),
  settle: (confirmed) => {
    get().request?.resolve(confirmed);
    set({ request: null });
  },
}));

/** Promise-based confirm: `if (await confirm({...})) doSomething()`. */
export const confirm = (options: ConfirmOptions) => useConfirmStore.getState().confirm(options);
