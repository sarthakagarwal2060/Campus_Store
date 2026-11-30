# CampusStore

CampusStore is an Expo/React Native campus essentials browsing app built with Expo Router, React Native core components, and local mock data.

## Run

```bash
npm install
npx expo start
```

## Navigation flow

Home tab -> choose a category -> dynamic `/category/[id]` screen -> browse products -> ADD shows a product-specific placeholder alert.

The root Stack contains the `(tabs)` layout and category detail route. The tabs preserve Home and Explore navigation.

## Folder tree

```text
src/
  app/
    _layout.tsx
    (tabs)/_layout.tsx
    (tabs)/index.tsx
    (tabs)/explore.tsx
    category/[id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
```

## TypeScript models

- `Category`: `id`, `name`, and `image`
- `Product`: `id`, `categoryId`, `name`, `price`, `quantity`, and `image`

The product `categoryId` is a relationship to a category `id`.

## Test scenarios

1. Search: type a query, verify the preview, and use the clear button.
2. Category: tap Stationery, Snacks, Study Gear, Bottles, or Room Essentials.
3. Products: verify two-column cards and category-only filtering.
4. ADD: verify the alert includes the selected product name.
5. Empty: open New Arrivals and verify the valid-empty state.
6. Invalid: open `/category/999` and verify the different Category not found view.
7. Back: return from a detail route to the tabs.

## Screenshots

Add two app screenshots here after running the app.
