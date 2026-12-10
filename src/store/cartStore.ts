import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { CartItem, Product } from '../types';

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  addItem: (product: Product) => void;
  changeQuantity: (productId: number, delta: number) => void;
  removeItem: (productId: number) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const addItem = (items: CartItem[], product: Product): CartItem[] =>
  items.some((item) => item.product.id === product.id)
    ? items.map((item) =>
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
      )
    : [...items, { product, quantity: 1 }];

const changeQuantity = (items: CartItem[], productId: number, delta: number): CartItem[] =>
  items
    .map((item) =>
      item.product.id === productId ? { ...item, quantity: item.quantity + delta } : item,
    )
    .filter((item) => item.quantity > 0);

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,
      addItem: (product) => set((state) => ({ items: addItem(state.items, product) })),
      changeQuantity: (productId, delta) =>
        set((state) => ({ items: changeQuantity(state.items, productId, delta) })),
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
