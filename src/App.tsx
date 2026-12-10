import { useCallback, useState } from 'react';
import { ConfirmDialog } from './components/ConfirmDialog/ConfirmDialog';
import { CartSidebar } from './components/CartSidebar/CartSidebar';
import { Header } from './components/Header/Header';
import { ProductGrid } from './components/ProductGrid/ProductGrid';
import { Toast } from './components/Toast/Toast';
import { useProducts } from './hooks/useProducts';
import { useToast } from './hooks/useToast';
import { useTranslation, type TranslationKey } from './i18n';
import { submitOrder } from './services/api';
import { selectTotalItems, selectTotalPrice, useCartStore } from './store/cartStore';
import { confirm } from './store/confirmStore';
import { formatPrice } from './utils/format';
import type { Product } from './types';
import styles from './App.module.css';

export default function App() {
  const { t } = useTranslation();
  const { products, status, retry } = useProducts();
  const { message, show } = useToast();
  const addItem = useCartStore((state) => state.addItem);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleAddToCart = useCallback(
    (product: Product) => {
      addItem(product);
      show(t('cart.added', { name: t(`products.${product.nameKey}` as TranslationKey) }));
    },
    [addItem, show, t],
  );

  const handleCheckout = async () => {
    const cart = useCartStore.getState();
    const confirmed = await confirm({
      title: t('cart.checkoutTitle'),
      message: t('cart.checkoutMessage', {
        count: selectTotalItems(cart),
        total: formatPrice(selectTotalPrice(cart)),
      }),
      confirmLabel: t('cart.checkout'),
    });
    if (!confirmed) return;

    setIsCheckingOut(true);
    try {
      // Read again: the cart may have changed while the dialog was open.
      const { items, clear, close } = useCartStore.getState();
      await submitOrder(items);
      clear();
      close();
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
        <Header />
        <ProductGrid
          products={products}
          status={status}
          onRetry={retry}
          onAddToCart={handleAddToCart}
        />
      </div>

      <CartSidebar isCheckingOut={isCheckingOut} onCheckout={handleCheckout} />

      <Toast message={message} />
      <ConfirmDialog />
    </>
  );
}
