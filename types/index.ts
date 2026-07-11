export interface Book {
  id: string;
  title: string;
  author: string;
  price: number;
  cover: string;
  description: string;
  rating: number;
  reviews: Review[];
  // Set only on the local mock/seed catalog, matching a Category["query"]
  // (see constants/categories.ts) so Home can filter seed books by genre.
  category?: string;
}

export interface Review {
  id: string;
  user: string;
  comment: string;
  rating: number;
}

export interface CartItem {
  book: Book;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addToCart: (book: Book) => void;
  removeFromCart: (bookId: string) => void;
  updateQuantity: (bookId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

import { NavigatorScreenParams } from '@react-navigation/native';

export interface SearchParams {
  // Open Library query to run immediately (e.g. from a Home shelf's
  // "See all" chevron) rather than waiting for the user to type.
  query: string;
  // Human-readable label shown in the search box for that query.
  label: string;
  // Distinguishes repeat navigations to the *same* category so the
  // driven search re-fires even if the params would otherwise be
  // identical to last time.
  key: number;
}

// Bottom tab navigator nested inside the root stack.
export type MainTabParamList = {
  Home: undefined;
  Search: SearchParams | undefined;
  Cart: undefined;
  Library: undefined;
};

// Root stack: hosts the tab navigator plus screens pushed on top of it.
export type RootStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  BookDetails: { id: string };
  Checkout: undefined;
};
