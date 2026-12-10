import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';

export const MAX_QUANTITY = 99;

const clampQuantity = (quantity: number) => Math.min(Math.max(quantity, 0), MAX_QUANTITY);

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product, quantity?: number) => void;
  changeQuantity: (productId: number, delta: number) => void;
  /** Sets an exact quantity; 0 removes the item. */
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const addItem = (items: CartItem[], product: Product, quantity: number): CartItem[] =>
  items.some((item) => item.product.id === product.id)
    ? items.map((item) =>
        item.product.id === product.id
          ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
          : item,
      )
    : [...items, { product, quantity: clampQuantity(quantity) }];

const setQuantity = (items: CartItem[], productId: number, quantity: number): CartItem[] =>
  items
    .map((item) =>
      item.product.id === productId ? { ...item, quantity: clampQuantity(quantity) } : item,
    )
    .filter((item) => item.quantity > 0);

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (product, quantity = 1) =>
        set((state) => ({ items: addItem(state.items, product, quantity) })),
      changeQuantity: (productId, delta) =>
        set((state) => {
          const current = state.items.find((item) => item.product.id === productId);
          if (!current) return state;
          return { items: setQuantity(state.items, productId, current.quantity + delta) };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => ({ items: setQuantity(state.items, productId, quantity) })),
      removeItem: (productId) =>
        set((state) => ({ items: state.items.filter((item) => item.product.id !== productId) })),
      clear: () => set({ items: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false }),
      toggle: () => set((state) => ({ isOpen: !state.isOpen })),
    }),
    {
      name: 'app.cart',
      storage: createJSONStorage(() => localStorage),
      // Only the cart contents survive a reload; the drawer always starts closed.
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

// Selectors return primitives, so subscribers re-render only when the value changes.
export const selectTotalItems = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
