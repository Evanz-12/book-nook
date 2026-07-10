import { Book } from '../types';
import {
  generateMockPrice,
  generateMockRating,
  generateMockReviews,
} from '../utils/seededMock';

const BASE_URL = 'https://openlibrary.org';
const COVERS_URL = 'https://covers.openlibrary.org/b/id';
// "?default=false" makes Open Library return a real 404 for a missing
// cover instead of its own blank placeholder image, so CoverImage's
// onError fallback fires instead of rendering a blank box.
const PLACEHOLDER_COVER = 'https://covers.openlibrary.org/b/id/0-M.jpg?default=false';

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

const workKeyToId = (key: string): string => key.replace('/works/', '');

const coverUrl = (coverId?: number): string =>
  coverId ? `${COVERS_URL}/${coverId}-M.jpg?default=false` : PLACEHOLDER_COVER;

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
