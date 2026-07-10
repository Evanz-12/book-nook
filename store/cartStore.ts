import { create } from 'zustand';
import { Book, CartState } from '../types';

const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addToCart: (book: Book) => {
    const existing = get().items.find((item) => item.book.id === book.id);

    if (existing) {
      set({
        items: get().items.map((item) =>
          item.book.id === book.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
      return;
    }

    set({ items: [...get().items, { book, quantity: 1 }] });
  },

  removeFromCart: (bookId: string) => {
    set({ items: get().items.filter((item) => item.book.id !== bookId) });
  },

  updateQuantity: (bookId: string, quantity: number) => {
    if (quantity <= 0) {
      get().removeFromCart(bookId);
      return;
    }

    set({
      items: get().items.map((item) =>
        item.book.id === bookId ? { ...item, quantity } : item
      ),
    });
  },

  clearCart: () => {
    set({ items: [] });
  },

  getTotalPrice: () => {
    return get().items.reduce(
      (total, item) => total + item.book.price * item.quantity,
      0
    );
  },

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },
}));

export default useCartStore;
