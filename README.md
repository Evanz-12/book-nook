# The Book Nook

**Cross-platform mobile bookstore · React Native · Expo · TypeScript**

A mobile storefront that lets readers discover books, browse a live catalog, search titles, view book details, manage their cart and complete a simulated checkout. Built as a mobile engineering assessment, it demonstrates API integration, reusable UI components, navigation, state management and automated testing.

[Developer portfolio](https://evansthedev.vercel.app) · [Features](#features) · [Run locally](#setup-instructions) · [Tests](#running-tests)

> **Project scope:** The catalog uses the Open Library API; prices, ratings and reviews are simulated. Checkout does not process real payments, and purchase history is not connected to a backend.

## Architecture

```mermaid
flowchart TD
    A[React Native screens] --> B[Shared UI components]
    A --> C[Data hooks]
    C --> D[Open Library API client]
    D --> E[Open Library]
    A --> F[Zustand stores]
    F --> G[Cart and checkout state]
    D --> H[Deterministic mock metadata]
```

The application separates route-level screens, reusable UI, API services, typed models and global state. The initial seed catalog provides a useful first screen while live results load.

## Features

- Home is a Netflix/Wattpad-style feed: a swipeable featured banner, then multiple named horizontal shelves ("Because you like X", "Popular This Week", "New Arrivals") stacked vertically — genre filter chips at the top retarget every shelf at once
- Home is seeded with a 60-book mock catalog (15 each across Mystery, Romance, Sci-Fi, Biography) so it's never empty on first paint — real Open Library results swap it in as soon as the API responds
- Infinite-scroll pagination (20 books per page) on both the Home's primary shelf and the Search tab's list view
- A dedicated Search tab with a full-width list view (cover thumbnail, title, author, price, rating) and debounced live search
- Library tab with a pill tab switcher (Current Reads / Archive / Reading Lists) and a "Discover more books" banner — an honest empty state, since there's no purchase-history backend
- A draggable, dismissible floating cart button (FAB) — snaps to whichever screen edge it's closer to, remembers where you left it, and reappears whenever the cart total goes up
- Pull-to-refresh and loading states throughout
- Consistent iconography via `@expo/vector-icons` (Ionicons) — tab bar, back button, ratings, and the fly-to-cart animation
- Book details screen with cover, author, price, description, rating, and reviews
- Add to Cart with a Reanimated "fly to cart" animation that flies from the book cover to the floating cart button, measuring both positions live so it lands correctly regardless of scroll position or where the FAB has been dragged
- Cart tab with quantity controls, per-item and running totals, and a live badge showing item count
- Checkout flow with an order summary and a success state that clears the cart
- Full loading/error/empty states across every screen
- Typed end-to-end with TypeScript (no `any`)

## Tech Stack

| Layer            | Choice                                          |
| ----------------- | ------------------------------------------------ |
| Framework          | Expo (SDK 54) + React Native                     |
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

- **Home's shelves share one data source**: "Because you like X", "Popular This Week", and "New Arrivals" are all derived (via different slices/orderings) from the same genre-filtered, paginated book list, rather than three independent live searches. Open Library has no separate "popular" or "new" endpoint, so this avoids tripling the API calls on every genre switch. The primary "Because you like X" shelf is the one that's paginated (scrolling it to the end calls `loadMore`); the other two are bounded, derived slices of that same data.
- **Library tab**: reserved in the tab bar per the design spec, but there's no purchase/read-history backend in this build, so each tab is an honest empty state ("Books you purchase will appear here.") rather than showing sample books dressed up as real history — plus a real "Browse stories" link back to Home.
- **Genres**: Open Library has no first-class genre field, so filter chips map to `subject:*` search queries (see `constants/categories.ts`).
- **Mock catalog (`constants/mockData.ts`)**: 60 real, well-known titles (15 each across Mystery, Romance, Sci-Fi, Biography) with curated descriptions; price/rating/reviews are generated the same deterministic way as live results (`utils/seededMock.ts`). Their ids are prefixed `mock-` and are resolved locally by `useBookDetails` (not sent to the API), so tapping into one always works, even offline. If the live fetch fails, the seed catalog stays on screen with a small "Showing saved picks — retry" banner instead of a blank error page.
- **Floating cart button**: a single instance rendered once at the app root (not per-screen) so its dragged position is always in real window coordinates — positioning it inside an individual screen's container previously caused its default spot to land off-screen, since that container is smaller than the full window (it excludes the tab bar and safe-area insets).

## Project Structure

```
book-nook/
├── components/         # Presentational UI building blocks
│   ├── ShelfBookCard.tsx       # Compact cover card for Home/Library's named shelves
│   ├── FeaturedBanner.tsx      # Swipeable promo banner + pagination dots
│   ├── BookListRow.tsx         # Full-width row for Search's list view
│   ├── BookDetails.tsx
│   ├── CartItem.tsx
│   ├── FilterChip.tsx
│   ├── PriceDisplay.tsx
│   ├── Rating.tsx              # Ionicons star + value, shared by cards/details
│   ├── CoverImage.tsx          # Image with loading spinner + Ionicons fallback
│   ├── SectionHeader.tsx       # Shelf title + chevron "see all"
│   ├── CheckoutButton.tsx
│   ├── FloatingCartButton.tsx  # Draggable, dismissible cart FAB (rendered once, at app root)
│   └── FlyToCartAnimation.tsx
├── screens/            # Route-level screens wired to navigation
│   ├── HomeScreen.tsx          # Featured banner + named horizontal shelves
│   ├── SearchScreen.tsx
│   ├── LibraryScreen.tsx       # Pill tabs + empty state + discover banner
│   ├── BookDetailsScreen.tsx
│   ├── CartScreen.tsx
│   └── CheckoutScreen.tsx
├── store/
│   ├── cartStore.ts    # Zustand cart store
│   └── fabStore.ts     # Floating cart button position/dismissed state + measurement helper
├── hooks/
│   ├── useBooks.ts         # List fetching + pagination + search
│   └── useBookDetails.ts   # Single book fetching
├── services/
│   └── api.ts          # Open Library API client
├── utils/
│   └── seededMock.ts   # Deterministic mock price/rating/reviews generator
├── constants/
│   ├── theme.ts         # Color palette, typography, radius tokens
│   ├── categories.ts    # Genre filter chips → search query mapping
│   └── mockData.ts      # 60-book seed catalog shown before live data arrives
├── types/
│   └── index.ts         # Shared TypeScript interfaces + navigation param lists
├── __tests__/
│   ├── PriceDisplay.test.tsx
│   ├── CartStore.test.ts
│   ├── api.test.ts
│   └── Checkout.test.tsx
└── App.tsx              # Root stack + bottom tab navigator + font loading + global FAB
```

## Setup Instructions

Install Node.js and use an Expo SDK 54-compatible development environment. If your installed Expo Go version is incompatible, use a compatible development build or emulator.

```bash
git clone https://github.com/Evanz-12/book-nook.git
cd book-nook
npm install
npx expo start
```

Scan the QR code with a compatible **Expo Go** app, or launch the Android emulator with `npm run android`. On macOS with an iOS simulator configured, use `npm run ios`.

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

## Engineering Highlights

| Area                       | Where                                                              |
| -------------------------- | ------------------------------------------------------------------- |
| TypeScript correctness      | `types/index.ts`, typed props/hooks/store throughout, no `any`      |
| State management            | `store/cartStore.ts` (Zustand)                                      |
| API integration             | `services/api.ts`, `hooks/useBooks.ts`, `hooks/useBookDetails.ts`    |
| Navigation                  | `App.tsx` (bottom tabs nested in a native stack)                    |
| Animation                   | `components/FlyToCartAnimation.tsx` (Reanimated)                    |
| Performance                 | Paginated `FlatList` on Home's primary shelf and on Search, `React.memo` on `ShelfBookCard`/`BookListRow`, `useCallback` handlers |
| Loading/error/empty states  | Every screen (skeletons, retry buttons, empty cart/library messages) |
| Testing                     | `__tests__/` (store, component, API, and checkout coverage)          |
| UI/UX polish                | Dark editorial theme, Playfair Display headings, consistent tokens via `constants/theme.ts` |

## Author

**Evans Onosetale Aikhenomian**
GitHub: [github.com/Evanz-12](https://github.com/Evanz-12)
Portfolio: [evansthedev.vercel.app](https://evansthedev.vercel.app)
