import { Book, Review } from '../types';

const BASE_URL = 'https://openlibrary.org';
const COVERS_URL = 'https://covers.openlibrary.org/b/id';
const PLACEHOLDER_COVER = 'https://covers.openlibrary.org/b/id/0-M.jpg';

const MOCK_REVIEWERS = [
  'Alex Morgan',
  'Jordan Lee',
  'Sam Rivera',
  'Taylor Chen',
  'Casey Brooks',
  'Morgan Blake',
];

const MOCK_COMMENTS = [
  'A gripping read from start to finish.',
  'Beautifully written, could not put it down.',
  'Solid story but the pacing dragged in places.',
  'One of the best books I have read this year.',
  'The characters felt real and well developed.',
  'Enjoyed it, though the ending felt rushed.',
];

interface OpenLibrarySearchDoc {
  key: string;
  title: string;
  author_name?: string[];
  cover_i?: number;
  first_sentence?: string[] | string;
}

interface OpenLibrarySearchResponse {
  docs: OpenLibrarySearchDoc[];
}

interface OpenLibraryWorkAuthor {
  author: { key: string };
}

interface OpenLibraryWorkResponse {
  key: string;
  title: string;
  description?: string | { value: string };
  covers?: number[];
  authors?: OpenLibraryWorkAuthor[];
}

interface OpenLibraryAuthorResponse {
  name: string;
}

// Deterministic string hash used to seed mock data so the same book
// id always produces the same price/reviews across renders and screens.
const hashSeed = (id: string): number => {
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash << 5) - hash + id.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
};

// Simple deterministic pseudo-random generator (mulberry32) seeded by id.
const createSeededRandom = (seed: number): (() => number) => {
  let state = seed;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const generateMockPrice = (id: string): number => {
  const random = createSeededRandom(hashSeed(id));
  const price = 5.99 + random() * (29.99 - 5.99);
  return Math.round(price * 100) / 100;
};

const generateMockReviews = (id: string): Review[] => {
  const random = createSeededRandom(hashSeed(id + 'reviews'));
  const count = 2 + Math.floor(random() * 3); // 2-4 reviews
  return Array.from({ length: count }, (_, index) => ({
    id: `${id}-review-${index}`,
    user: MOCK_REVIEWERS[Math.floor(random() * MOCK_REVIEWERS.length)],
    comment: MOCK_COMMENTS[Math.floor(random() * MOCK_COMMENTS.length)],
    rating: 3 + Math.floor(random() * 3), // 3-5 stars
  }));
};

const generateMockRating = (id: string): number => {
  const random = createSeededRandom(hashSeed(id + 'rating'));
  return Math.round((3 + random() * 2) * 10) / 10; // 3.0-5.0
};

const workKeyToId = (key: string): string => key.replace('/works/', '');

const coverUrl = (coverId?: number): string =>
  coverId ? `${COVERS_URL}/${coverId}-M.jpg` : PLACEHOLDER_COVER;

const extractDescription = (
  description: OpenLibraryWorkResponse['description']
): string => {
  if (!description) return 'No description available for this title.';
  return typeof description === 'string' ? description : description.value;
};

const fetchAuthorName = async (authorKey: string): Promise<string> => {
  try {
    const response = await fetch(`${BASE_URL}${authorKey}.json`);
    if (!response.ok) throw new Error('Failed to fetch author');
    const data: OpenLibraryAuthorResponse = await response.json();
    return data.name;
  } catch {
    return 'Unknown Author';
  }
};

export const fetchBooks = async (
  query: string = 'fiction',
  page: number = 1
): Promise<Book[]> => {
  try {
    const limit = 20;
    const response = await fetch(
      `${BASE_URL}/search.json?q=${encodeURIComponent(
        query
      )}&page=${page}&limit=${limit}`
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch books: ${response.status}`);
    }

    const data: OpenLibrarySearchResponse = await response.json();

    return data.docs.map((doc) => {
      const id = workKeyToId(doc.key);
      return {
        id,
        title: doc.title,
        author: doc.author_name?.[0] ?? 'Unknown Author',
        price: generateMockPrice(id),
        cover: coverUrl(doc.cover_i),
        description: Array.isArray(doc.first_sentence)
          ? doc.first_sentence[0]
          : doc.first_sentence ?? 'No description available for this title.',
        rating: generateMockRating(id),
        reviews: generateMockReviews(id),
      };
    });
  } catch (error) {
    throw error instanceof Error
      ? error
      : new Error('An unknown error occurred while fetching books.');
  }
};

export const fetchBookDetails = async (id: string): Promise<Book> => {
  try {
    const response = await fetch(`${BASE_URL}/works/${id}.json`);

    if (!response.ok) {
      throw new Error(`Failed to fetch book details: ${response.status}`);
    }

    const data: OpenLibraryWorkResponse = await response.json();

    const author = data.authors?.[0]
      ? await fetchAuthorName(data.authors[0].author.key)
      : 'Unknown Author';

    return {
      id,
      title: data.title,
      author,
      price: generateMockPrice(id),
      cover: coverUrl(data.covers?.[0]),
      description: extractDescription(data.description),
      rating: generateMockRating(id),
      reviews: generateMockReviews(id),
    };
  } catch (error) {
    throw error instanceof Error
      ? error
      : new Error('An unknown error occurred while fetching book details.');
  }
};
