import { PRODUCTS } from '../data/products';
import type { CartItem, Product } from '../types';

const PRODUCTS_DELAY_MS = 1500;
const CHECKOUT_DELAY_MS = 2000;

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

type MockEndpoint = 'products' | 'checkout';

/**
 * Dev-only failure switch for exercising error states, e.g.
 * `http://localhost:5173/?mockFail=products,checkout`.
 */
function shouldFail(endpoint: MockEndpoint): boolean {
  if (!import.meta.env.DEV) return false;
  const param = new URLSearchParams(window.location.search).get('mockFail');
  return param?.split(',').includes(endpoint) ?? false;
}

/** Simulates fetching the product catalogue from a remote API. */
export async function fetchProducts(): Promise<Product[]> {
  await delay(PRODUCTS_DELAY_MS);
  if (shouldFail('products')) throw new Error('Mock products request failed');
  return PRODUCTS;
}

/** Simulates submitting an order. */
export async function submitOrder(items: CartItem[]): Promise<void> {
  if (items.length === 0) throw new Error('Cart is empty');
  await delay(CHECKOUT_DELAY_MS);
  if (shouldFail('checkout')) throw new Error('Mock checkout request failed');
}
