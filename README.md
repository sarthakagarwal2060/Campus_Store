# CampusStore

CampusStore is a mobile-first campus essentials browsing app built with Expo, React Native, TypeScript, and Expo Router. Students can browse sample stationery, snacks, study gear, bottles, and room essentials.

This is a local-data browsing demo, not an e-commerce checkout: it has no backend, account system, persistent cart, or payment flow. The **ADD** button displays a product-specific “Cart is coming soon!” alert.

## Features

- CampusStore home screen with campus location, tagline, and category browsing.
- Controlled search input with a clear button and “Searching for” preview. Search is intentionally a preview and does not filter the catalog.
- Reusable, data-driven category cards.
- Home and Explore tabs, plus a dynamic category detail route.
- Category-specific products in a two-column `FlatList`.
- Product cards with image, name, package size, rupee price, and placeholder ADD action.
- Separate empty-catalog and invalid-category screens.
- Local mock data in typed TypeScript arrays.

## Technology

- Expo SDK 58
- React Native 0.88
- TypeScript
- Expo Router
- React Native core UI components and `StyleSheet`

## Getting started

Install the project dependencies:

```bash
npm install
```

Start Expo:

```bash
npx expo start
```

Use the Expo CLI prompts to open the app on a connected device, emulator, or browser. You can also start a platform directly:

```bash
npm run android
npm run ios
npm run web
```

## Navigation and behavior

1. The root Stack in `src/app/_layout.tsx` contains the tab navigator and the dynamic category screen.
2. The Home tab renders the controlled search field and maps the category data into reusable cards.
3. Selecting a category pushes `/category/[id]` with that category's ID.
4. The category route finds the selected category and filters products by matching `product.categoryId`.
5. Product cards display sample catalog information. ADD shows a product-specific alert and does not store cart state.
6. A valid category with no products shows “No products here yet.” An unknown ID shows “Category not found.”

The `New Arrivals` category intentionally has no products so the valid-empty state can be checked without modifying the data.

## Project structure

```text
src/
  app/
    _layout.tsx              # Root Stack
    (tabs)/
      _layout.tsx            # Home and Explore tabs
      index.tsx              # Home, controlled search, category grid
      explore.tsx            # Explore tab
    category/
      [id].tsx               # Dynamic category catalog
  components/
    CategoryCard.tsx         # Reusable category card
    ProductCard.tsx          # Reusable product card and ADD callback
  data/
    categories.ts            # Category type and local category data
    products.ts              # Product type and local product data
```

## Data models

`Category` is defined in `src/data/categories.ts`:

```ts
type Category = {
  id: string;
  name: string;
  image: string;
};
```

`Product` is defined in `src/data/products.ts`:

```ts
type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

Each product's `categoryId` must match a category's `id`. The category screen uses that relationship to show only the selected category's products.

## Quality checks

Run the app-source linter and TypeScript check:

```bash
npm run lint
npx tsc --noEmit
```

Optional bundle checks:

```bash
npx expo export --platform android
npx expo export --platform web
```

## Manual test checklist

1. **Home and layout:** Open Home and check the CampusStore branding, location, search, and category grid. Scroll through the grid.
2. **Search:** Enter text and check the preview; clear it and confirm the preview disappears. Whitespace-only input should not show the preview.
3. **Category navigation:** Open Stationery, Campus Snacks, Study Gear, Bottles, and Room Essentials. Confirm the title and products match each category.
4. **Product cards:** Confirm two cards per row, product details, rupee prices, and a product-specific ADD alert.
5. **Empty catalog:** Open New Arrivals and confirm the empty message appears instead of product cards.
6. **Unknown category:** Open `/category/999` and confirm the “Category not found” screen appears.
7. **Back and tabs:** Return from a category screen and confirm Home and Explore remain available.
8. **Small screens:** Check that text and cards remain readable on a phone-sized viewport.

## Screenshots and demo

For the assignment submission, add two screenshots of the running app and link or embed them here. Suggested captures:

1. Home screen showing the search field and categories.
2. A category detail screen showing the product grid.

Also prepare a 30–60 second walkthrough covering search preview, category navigation, product filtering, the ADD placeholder alert, and the empty or invalid state. Screenshots and a demo recording are not included in this repository yet.

## Submission checklist

- Repository URL: add the student-owned repository link.
- Milestone tag or commit link: add the `assignment-5` tag/commit link when published.
- Screenshots: add two captures as described above.
- Demo: provide a 30–60 second recording.
- README: summarize the changes for the submitted milestone.

## Limitations

- Product and category data is mock data stored in the repository.
- Category images use remote URLs and may not load without an internet connection.
- Search does not filter products.
- ADD only displays an alert; there is no cart, quantity management, checkout, or persistence.
- The project does not include authentication, APIs, a backend, or a database.
