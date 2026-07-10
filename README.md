# 📚 The Book Nook

A React Native mobile app for a small independent bookstore, built for the Bumpa engineering assessment. Customers can browse a live catalog of books, view details and reviews, manage a shopping cart, and check out — all wrapped in a dark, editorial UI with a dusty steel-blue accent and serif book titles.

## Features

- Browse books pulled live from the Open Library API, organized into a Home feed with genre filter chips and a horizontally-scrolling shelf
- A dedicated Search tab with a full-width list view (cover thumbnail, title, author, price, rating) and infinite-scroll pagination
- Pull-to-refresh and skeleton loading states
- Book details screen with cover, author, price, description, rating, and reviews
- Add to Cart with a subtle Reanimated "fly to cart" animation that lands on the Cart tab icon
- Cart tab with quantity controls, per-item and running totals, and a live badge showing item count
- Checkout flow with an order summary and a success state that clears the cart
- Full loading/error/empty states across every screen
- Typed end-to-end with TypeScript (no `any`)

## Tech Stack

| Layer            | Choice                                          |
| ----------------- | ------------------------------------------------ |
| Framework          | Expo (SDK 57) + React Native                     |
| Language           | TypeScript                                        |
| Navigation         | React Navigation (bottom tabs nested in a native stack) |
| State management   | Zustand                                           |
| Animation          | React Native Reanimated                           |
| Typography         | System font + Playfair Display (`@expo-google-fonts`) |
| Data source        | Open Library API                                  |
| Testing            | Jest + React Native Testing Library               |

## Technical Choices

**Why Zustand?** The cart is small, global, and read/written from several unrelated screens (Cart tab badge, Book Details, Cart, Checkout). Zustand gives a single store with plain selector hooks and no boilerplate, action creators, or reducers to wire up — a good fit for state this size, without pulling in Redux/Context ceremony for what is essentially one slice of shared state.

**Why Reanimated?** The "fly to cart" animation runs on the UI thread, so it stays smooth even while JS is busy fetching data or re-rendering the list. `withTiming`/`withSequence` express the position, scale, and fade curves declaratively without manually orchestrating multiple `Animated.timing` calls.

**Why Expo?** Expo (managed workflow) removes the native build/config overhead so the app can be scaffolded, iterated on, and run on a physical device via Expo Go quickly — appropriate for an assessment with a fixed time budget, while still supporting the native modules this app needs (Reanimated, screens, safe-area-context, custom fonts).

**Why a nested tab + stack navigator?** The design calls for a persistent bottom tab bar (Home, Search, Cart, Library) alongside push-style screens (Book Details, Checkout) that shouldn't show tabs. Nesting the tab navigator as a single screen inside the root stack keeps the tab bar mounted while Book Details/Checkout still get a native back gesture and header.

## Scope Notes

A couple of judgment calls made explicit for the reviewer:

- **Home's "sections"**: rather than rendering several simultaneous Netflix-style rows (one per genre, each independently paginated), Home shows a single horizontally-scrolling shelf whose contents swap when a filter chip is tapped. This keeps the API call/pagination surface simple while still matching the row-of-cards + pill-filter visual language.
- **Library tab**: reserved in the tab bar per the design spec, but there's no order-history persistence in this build, so it renders an honest empty state rather than fabricated data.
- **Genres**: Open Library has no first-class genre field, so filter chips map to `subject:*` search queries (see `constants/categories.ts`).

## Project Structure

```
book-nook/
├── components/         # Presentational UI building blocks
│   ├── BookCard.tsx           # Vertical card for Home's horizontal shelf
│   ├── BookListRow.tsx        # Full-width row for Search's list view
│   ├── BookDetails.tsx
│   ├── CartItem.tsx
│   ├── FilterChip.tsx
│   ├── PriceDisplay.tsx
│   ├── CheckoutButton.tsx
│   └── FlyToCartAnimation.tsx
├── screens/            # Route-level screens wired to navigation
│   ├── HomeScreen.tsx
│   ├── SearchScreen.tsx
│   ├── LibraryScreen.tsx
│   ├── BookDetailsScreen.tsx
│   ├── CartScreen.tsx
│   └── CheckoutScreen.tsx
├── store/
│   └── cartStore.ts    # Zustand cart store
├── hooks/
│   ├── useBooks.ts         # List fetching + pagination + search
│   └── useBookDetails.ts   # Single book fetching
├── services/
│   └── api.ts          # Open Library API client + mock price/review generation
├── constants/
│   ├── theme.ts         # Color palette, typography, radius tokens
│   ├── categories.ts    # Genre filter chips → search query mapping
│   └── layout.ts        # Shared layout constants (e.g. cart tab icon position)
├── types/
│   └── index.ts         # Shared TypeScript interfaces + navigation param lists
├── __tests__/
│   ├── PriceDisplay.test.tsx
│   ├── CartStore.test.ts
│   ├── api.test.ts
│   └── Checkout.test.tsx
└── App.tsx              # Root stack + bottom tab navigator + font loading
```

## Setup Instructions

```bash
git clone https://github.com/Evanz-12/book-nook.git
cd book-nook
npm install
npx expo start
```

Scan the QR code with **Expo Go** on an Android device to run the app, or press `a` in the terminal to launch an Android emulator.

## Running Tests

```bash
npm test
```

Runs the Jest + React Native Testing Library suite covering the cart store, the pricing component, the checkout button, and the API service (including error paths).

## API Info

Book data comes from the free [Open Library API](https://openlibrary.org/developers/api):

- `GET /search.json?q={query}&page={page}&limit=20` — search results for the Home and Search screens
- `GET /works/{id}.json` — full work details for the Book Details screen
- `https://covers.openlibrary.org/b/id/{cover_id}-M.jpg` — cover images

Open Library doesn't provide prices or reviews, so both are generated deterministically from a seeded hash of each book's id — the same book always gets the same mock price, rating, and reviews across renders and sessions.

## Assessment Areas Addressed

| Area                       | Where                                                              |
| -------------------------- | ------------------------------------------------------------------- |
| TypeScript correctness      | `types/index.ts`, typed props/hooks/store throughout, no `any`      |
| State management            | `store/cartStore.ts` (Zustand)                                      |
| API integration             | `services/api.ts`, `hooks/useBooks.ts`, `hooks/useBookDetails.ts`    |
| Navigation                  | `App.tsx` (bottom tabs nested in a native stack)                    |
| Animation                   | `components/FlyToCartAnimation.tsx` (Reanimated)                    |
| Performance                 | Paginated `FlatList`, `React.memo` on `BookCard`/`BookListRow`, `useCallback` handlers |
| Loading/error/empty states  | Every screen (skeletons, retry buttons, empty cart/library messages) |
| Testing                     | `__tests__/` (store, component, API, and checkout coverage)          |
| UI/UX polish                | Dark editorial theme, Playfair Display headings, consistent tokens via `constants/theme.ts` |

## Author

**Evans Onosetale Aikhenomian**
GitHub: [github.com/Evanz-12](https://github.com/Evanz-12)
Portfolio: [evansthedev.vercel.app](https://evansthedev.vercel.app)
