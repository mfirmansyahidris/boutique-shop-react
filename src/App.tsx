import { useCallback, useState } from 'react';
import { CartSidebar } from './components/CartSidebar/CartSidebar';
import { Header } from './components/Header/Header';
import { ProductGrid } from './components/ProductGrid/ProductGrid';
import { Toast } from './components/Toast/Toast';
import { useCart } from './hooks/useCart';
import { useProducts } from './hooks/useProducts';
import { useToast } from './hooks/useToast';
import { useTranslation, type TranslationKey } from './i18n';
import { submitOrder } from './services/api';
import type { Product } from './types';
import styles from './App.module.css';

export default function App() {
  const { t } = useTranslation();
  const { products, status, retry } = useProducts();
  const cart = useCart();
  const toast = useToast();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const toggleCart = useCallback(() => setIsCartOpen((open) => !open), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const { addItem } = cart;
  const { show } = toast;
  const handleAddToCart = useCallback(
    (product: Product) => {
      addItem(product);
      show(t('cart.added', { name: t(`products.${product.nameKey}` as TranslationKey) }));
    },
    [addItem, show, t],
  );

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      await submitOrder(cart.items);
      cart.clear();
      closeCart();
      show(t('cart.checkoutSuccess'));
    } catch {
      show(t('cart.checkoutError'));
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <Header cartCount={cart.totalItems} onCartClick={toggleCart} />
        <ProductGrid
          products={products}
          status={status}
          onRetry={retry}
          onAddToCart={handleAddToCart}
        />
      </div>

      <CartSidebar
        isOpen={isCartOpen}
        items={cart.items}
        totalPrice={cart.totalPrice}
        isCheckingOut={isCheckingOut}
        onClose={closeCart}
        onChangeQuantity={cart.changeQuantity}
        onCheckout={handleCheckout}
      />

      <Toast message={toast.message} />
    </>
  );
}
