export interface Product {
  id: number;
  /** Translation key under `products.*` */
  nameKey: string;
  price: number;
  image: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
