# Boutique Shop (React + Vite)

The product page from `legacy/index.html`, migrated to React 19 + TypeScript + Vite,
with Zustand for state and a built-in language switcher (繁體中文 / English / Bahasa Indonesia).

## Running

```bash
npm install
npm run dev      # dev server at http://localhost:5173
npm run build    # typecheck + production build
npm run lint
```

### Simulating API failures (dev only)

The mock API can be forced to fail so the error states can be checked:

- `http://localhost:5173/?mockFail=products` — product list fails to load (shows Retry)
- `http://localhost:5173/?mockFail=checkout` — checkout fails (error notification, cart kept)
- `?mockFail=products,checkout` — both

The switch is ignored in production builds.

## Features

| Feature | Where |
|---|---|
| Product list with loading / error / retry states | `hooks/useProducts.ts`, `components/ProductGrid` |
| Search box, debounced 300ms, matches names in the current language | `hooks/useDebouncedValue.ts`, `hooks/useProductSearch.ts`, `components/SearchBox` |
| Add any quantity at once; type an exact quantity in the cart (1–99) | `components/QuantityInput`, `store/cartStore.ts` (`addItem`, `setQuantity`) |
| Notification when an item is added (stacked, dismissible, "View cart") | `store/notificationStore.ts`, `components/Notifications` |
| Confirm dialog before checkout and before removing an item | `store/confirmStore.ts` (`await confirm(...)`), `components/ConfirmDialog` |
| Total quantity (header badge, cart header, cart summary) and subtotals | `selectTotalItems` / `selectTotalPrice` in `store/cartStore.ts` |
| Cart persists across reloads | Zustand `persist` middleware (`localStorage` key `app.cart`) |
| Language switcher, remembered across visits | `i18n/`, `components/LanguageSwitcher` |

## Structure

```
src/
  components/   One folder per component: TSX + CSS Module
  hooks/        useProducts, useProductSearch, useDebouncedValue
  store/        Zustand stores: cart, confirm dialog, notifications
  i18n/         LanguageProvider, translate(), locales/
  services/     Mock API (fetchProducts, submitOrder)
  data/ types/ utils/ styles/
```

State ownership:

- **Shared app state** (cart contents, drawer open, dialog request, notifications) lives in
  Zustand stores. Components subscribe with selectors, so e.g. the header re-renders only when
  the item count changes.
- **Local UI state** (search text, a card's chosen quantity, checkout in progress) stays in
  `useState` inside the component or hook that owns it.
- **Language** uses React Context, since it is read almost everywhere and rarely changes.

## Issues fixed from the original page

The original file marks 16 problems with `問題` comments. How each was handled:

| # | Original problem | Resolution |
|---|---|---|
| 1 | Fixed `width: 1200px` | `max-width: 1200px` |
| 2 | Cart icon uses `float`, breaks on small screens | Flex header with `flex-wrap` |
| 3, 4 | Grid breaks on mobile, media queries incomplete | `auto-fill` grid → 2 columns ≤768px → 1 column ≤420px |
| 5 | Over-nested selectors | CSS Modules, flat class names, CSS variables for colors |
| 6 | Global variables | Zustand stores and hooks |
| 7, 15 | No error handling on API calls / load | `loading`/`success`/`error` status with Retry |
| 8, 11, 13 | Repeated DOM queries, `innerHTML` rebuilds, per-button handlers | Declarative React rendering; `memo` on `ProductCard`. Removing `innerHTML` also removes the XSS risk of injecting product names as HTML |
| 9 | Search without debounce, re-renders the whole list | Search box with `useDebouncedValue` (300ms) + `useMemo` filtering |
| 10 | No feedback after adding to cart | Notifications |
| 12 | Checkout without loading state | Confirm dialog, then a disabled "Processing…" button; errors are reported and the cart is kept |
| 14 | `resize` listener without debounce | **Removed.** It only called `console.log` and nothing depends on the window size (layout is handled by CSS), so there was nothing to debounce |
| 16 | Global `click` listener never cleaned up | Backdrop click + Escape handler registered in `useEffect` with cleanup |

Other fixes: quantities could only change one step at a time (now any amount), prices have
thousands separators, the cart badge is hidden at 0, and the controls have accessible labels.

## Adding a language

1. Create `src/i18n/locales/<code>.ts` typed as `Dictionary`. TypeScript reports any missing key.
2. Register it in `LANGUAGES` in `src/i18n/config.ts`.
