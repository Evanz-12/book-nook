import { fetchBookDetails, fetchBooks } from '../services/api';

const jsonResponse = (body: unknown, ok = true): Response =>
  ({
    ok,
    status: ok ? 200 : 404,
    json: async () => body,
  } as Response);

describe('fetchBooks', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('returns an array of books', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse({
        docs: [
          {
            key: '/works/OL1W',
            title: 'Dune',
            author_name: ['Frank Herbert'],
            cover_i: 12345,
          },
        ],
      })
    );

    const books = await fetchBooks('dune', 1);

    expect(Array.isArray(books)).toBe(true);
    expect(books).toHaveLength(1);
    expect(books[0]).toMatchObject({
      id: 'OL1W',
      title: 'Dune',
      author: 'Frank Herbert',
    });
    expect(typeof books[0].price).toBe('number');
    expect(books[0].reviews.length).toBeGreaterThan(0);
  });

  it('handles network errors', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(
      new Error('Network request failed')
    );

    await expect(fetchBooks('dune', 1)).rejects.toThrow(
      'Network request failed'
    );
  });
});

describe('fetchBookDetails', () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  it('returns a book object', async () => {
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce(
        jsonResponse({
          key: '/works/OL1W',
          title: 'Dune',
          description: 'A science fiction epic.',
          covers: [12345],
          authors: [{ author: { key: '/authors/OL1A' } }],
        })
      )
      .mockResolvedValueOnce(jsonResponse({ name: 'Frank Herbert' }));

    const book = await fetchBookDetails('OL1W');

    expect(book).toMatchObject({
      id: 'OL1W',
      title: 'Dune',
      author: 'Frank Herbert',
      description: 'A science fiction epic.',
    });
  });

  it('handles an invalid id', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce(
      jsonResponse({}, false)
    );

    await expect(fetchBookDetails('invalid-id')).rejects.toThrow();
  });
});
