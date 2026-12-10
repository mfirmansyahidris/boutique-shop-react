# Boutique Shop (React + Vite)

The product page from `legacy/index.html`, migrated to React 19 + TypeScript + Vite.

## Running

```bash
npm install
npm run dev      # dev server
npm run build    # typecheck + production build
npm run lint
```

## Structure

```
src/
  components/   UI per component (TSX + CSS Module)
  hooks/        useCart, useProducts, useToast
  i18n/         LanguageProvider, translate(), locales/
  services/     mock API (fetchProducts, submitOrder)
  data/ types/ utils/ styles/
```

## Languages

Available: 繁體中文 (default), English, Bahasa Indonesia. The choice is saved to
`localStorage`; on a first visit the app follows the browser language.

To add a language: create `src/i18n/locales/<code>.ts` typed as `Dictionary`
(TypeScript flags any missing key), then register it in `LANGUAGES` in
`src/i18n/config.ts`.
