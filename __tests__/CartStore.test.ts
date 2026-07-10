import useCartStore from '../store/cartStore';
import { Book } from '../types';

const makeBook = (overrides: Partial<Book> = {}): Book => ({
  id: 'OL1W',
  title: 'Test Book',
  author: 'Test Author',
  price: 10,
  cover: 'https://covers.openlibrary.org/b/id/1-M.jpg',
  description: 'A test book.',
  rating: 4.5,
  reviews: [],
  ...overrides,
});

describe('useCartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] });
  });

  it('addToCart adds a new item', () => {
    const book = makeBook();
    useCartStore.getState().addToCart(book);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0]).toEqual({ book, quantity: 1 });
  });

  it('addToCart increments quantity if the book already exists', () => {
    const book = makeBook();
    useCartStore.getState().addToCart(book);
    useCartStore.getState().addToCart(book);

    const { items } = useCartStore.getState();
    expect(items).toHaveLength(1);
    expect(items[0].quantity).toBe(2);
  });

  it('removeFromCart removes the item by book id', () => {
    const book = makeBook();
    useCartStore.getState().addToCart(book);
    useCartStore.getState().removeFromCart(book.id);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('updateQuantity updates the quantity of an existing item', () => {
    const book = makeBook();
    useCartStore.getState().addToCart(book);
    useCartStore.getState().updateQuantity(book.id, 5);

    expect(useCartStore.getState().items[0].quantity).toBe(5);
  });

  it('updateQuantity removes the item when quantity is 0 or less', () => {
    const book = makeBook();
    useCartStore.getState().addToCart(book);
    useCartStore.getState().updateQuantity(book.id, 0);

    expect(useCartStore.getState().items).toHaveLength(0);
  });

  it('getTotalPrice calculates the total across all items', () => {
    const bookA = makeBook({ id: 'OL1W', price: 10 });
    const bookB = makeBook({ id: 'OL2W', price: 20 });
    useCartStore.getState().addToCart(bookA);
    useCartStore.getState().addToCart(bookB);
    useCartStore.getState().updateQuantity(bookB.id, 2);

    expect(useCartStore.getState().getTotalPrice()).toBe(50);
  });

  it('getTotalItems sums the quantity across all items', () => {
    const bookA = makeBook({ id: 'OL1W' });
    const bookB = makeBook({ id: 'OL2W' });
    useCartStore.getState().addToCart(bookA);
    useCartStore.getState().addToCart(bookB);
    useCartStore.getState().updateQuantity(bookB.id, 3);

    expect(useCartStore.getState().getTotalItems()).toBe(4);
  });

  it('clearCart empties the cart', () => {
    useCartStore.getState().addToCart(makeBook());
    useCartStore.getState().clearCart();

    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
