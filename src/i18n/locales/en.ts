import type { Dictionary } from './zh-TW';

const en: Dictionary = {
  shop: { title: 'Boutique Store' },
  cart: {
    button: 'Cart',
    title: 'Shopping Cart',
    close: 'Close cart',
    empty: 'Your cart is empty',
    total: 'Total',
    checkout: 'Checkout',
    processing: 'Processing...',
    checkoutSuccess: 'Checkout successful! Thank you for your purchase.',
    checkoutError: 'Checkout failed. Please try again later.',
    decrease: 'Decrease quantity',
    increase: 'Increase quantity',
    remove: 'Remove item',
    removeTitle: 'Remove item?',
    removeMessage: 'Remove “{name}” from your cart?',
    checkoutTitle: 'Confirm checkout',
    checkoutMessage: '{count} item(s), total {total}. Proceed to checkout?',
    added: 'Added {quantity} × {name} to your cart',
    viewCart: 'View cart',
    totalQuantity: 'Total quantity',
    subtotal: 'Subtotal',
    quantity: 'Quantity',
  },
  products: {
    loading: 'Loading...',
    loadError: 'Failed to load products.',
    retry: 'Retry',
    addToCart: 'Add to Cart',
    image: 'Image',
    earphones: 'Wireless Bluetooth Earphones',
    smartwatch: 'Smartwatch',
    powerbank: 'Portable Power Bank',
    mouse: 'Wireless Mouse',
    keyboard: 'Mechanical Keyboard',
    webcam: 'Webcam',
    usb: 'USB Flash Drive',
    speaker: 'Desktop Speaker',
  },
  language: { label: 'Language' },
  dialog: {
    confirm: 'Confirm',
    cancel: 'Cancel',
  },
  notification: {
    dismiss: 'Dismiss notification',
  },
};

export default en;
