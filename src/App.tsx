import { useCallback, useState } from 'react';
import { ConfirmDialog } from './components/ConfirmDialog/ConfirmDialog';
import { CartSidebar } from './components/CartSidebar/CartSidebar';
import { Header } from './components/Header/Header';
import { SearchBox } from './components/SearchBox/SearchBox';
import { ProductGrid } from './components/ProductGrid/ProductGrid';
import { Notifications } from './components/Notifications/Notifications';
import { useProductSearch } from './hooks/useProductSearch';
import { useProducts } from './hooks/useProducts';
import { useTranslation, type TranslationKey } from './i18n';
import { submitOrder } from './services/api';
import { selectTotalItems, selectTotalPrice, useCartStore } from './store/cartStore';
import { confirm } from './store/confirmStore';
import { notify } from './store/notificationStore';
import { formatPrice } from './utils/format';
import type { Product } from './types';
import styles from './App.module.css';

export default function App() {
  const { t } = useTranslation();
  const { products, status, retry } = useProducts();
  const search = useProductSearch(products);
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.open);
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const handleAddToCart = useCallback(
    (product: Product, quantity: number) => {
      addItem(product, quantity);
      notify({
        type: 'success',
        message: (t) =>
          t('cart.added', {
            quantity,
            name: t(`products.${product.nameKey}` as TranslationKey),
          }),
        action: { label: (t) => t('cart.viewCart'), onClick: openCart },
      });
    },
    [addItem, openCart],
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
      notify({ type: 'success', message: (t) => t('cart.checkoutSuccess') });
    } catch {
      notify({ type: 'error', message: (t) => t('cart.checkoutError') });
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <>
      <div className={styles.container}>
        <Header />
        {status === 'success' && (
          <>
            <SearchBox value={search.query} onChange={search.setQuery} />
            {search.debouncedQuery && (
              <p className={styles.resultCount} aria-live="polite">
                {t('search.resultCount', { count: search.results.length })}
              </p>
            )}
          </>
        )}
        <ProductGrid
          products={search.results}
          query={search.debouncedQuery}
          status={status}
          onRetry={retry}
          onAddToCart={handleAddToCart}
        />
      </div>

      <CartSidebar isCheckingOut={isCheckingOut} onCheckout={handleCheckout} />

      <Notifications />
      <ConfirmDialog />
    </>
  );
}
