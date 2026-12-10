import { PRODUCTS } from '../data/products';
import type { CartItem, Product } from '../types';

const PRODUCTS_DELAY_MS = 1500;
const CHECKOUT_DELAY_MS = 2000;

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/** Simulates fetching the product catalogue from a remote API. */
export async function fetchProducts(): Promise<Product[]> {
  await delay(PRODUCTS_DELAY_MS);
  return PRODUCTS;
}

/** Simulates submitting an order. */
export async function submitOrder(items: CartItem[]): Promise<void> {
  if (items.length === 0) throw new Error('Cart is empty');
  await delay(CHECKOUT_DELAY_MS);
}
