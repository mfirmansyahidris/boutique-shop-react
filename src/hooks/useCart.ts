import { useCallback, useMemo, useReducer } from 'react';
import type { CartItem, Product } from '../types';

type CartAction =
  | { type: 'add'; product: Product }
  | { type: 'changeQuantity'; productId: number; delta: number }
  | { type: 'clear' };

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const exists = state.some((item) => item.product.id === action.product.id);
      if (!exists) return [...state, { product: action.product, quantity: 1 }];
      return state.map((item) =>
        item.product.id === action.product.id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    }
    case 'changeQuantity':
      return state
        .map((item) =>
          item.product.id === action.productId
            ? { ...item, quantity: item.quantity + action.delta }
            : item,
        )
        .filter((item) => item.quantity > 0);
    case 'clear':
      return [];
  }
}

export function useCart() {
  const [items, dispatch] = useReducer(cartReducer, []);

  const addItem = useCallback((product: Product) => dispatch({ type: 'add', product }), []);
  const changeQuantity = useCallback(
    (productId: number, delta: number) => dispatch({ type: 'changeQuantity', productId, delta }),
    [],
  );
  const clear = useCallback(() => dispatch({ type: 'clear' }), []);

  const { totalItems, totalPrice } = useMemo(
    () =>
      items.reduce(
        (acc, { product, quantity }) => ({
          totalItems: acc.totalItems + quantity,
          totalPrice: acc.totalPrice + product.price * quantity,
        }),
        { totalItems: 0, totalPrice: 0 },
      ),
    [items],
  );

  return { items, totalItems, totalPrice, addItem, changeQuantity, clear };
}
