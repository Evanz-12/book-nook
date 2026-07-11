import { Review } from '../types';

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

export const generateMockPrice = (id: string): number => {
  const random = createSeededRandom(hashSeed(id));
  const price = 5.99 + random() * (29.99 - 5.99);
  return Math.round(price * 100) / 100;
};

export const generateMockReviews = (id: string): Review[] => {
  const random = createSeededRandom(hashSeed(id + 'reviews'));
  const count = 2 + Math.floor(random() * 3); // 2-4 reviews

  // Shuffle a copy of the reviewer pool (Fisher-Yates) and take the first
  // `count` names, so a single book's reviews never repeat the same
  // reviewer — independent random draws per review previously allowed
  // that (e.g. "Taylor Chen" showing up twice on the same book).
  const shuffledReviewers = [...MOCK_REVIEWERS];
  for (let i = shuffledReviewers.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [shuffledReviewers[i], shuffledReviewers[j]] = [
      shuffledReviewers[j],
      shuffledReviewers[i],
    ];
  }

  return Array.from({ length: count }, (_, index) => ({
    id: `${id}-review-${index}`,
    user: shuffledReviewers[index],
    comment: MOCK_COMMENTS[Math.floor(random() * MOCK_COMMENTS.length)],
    rating: 3 + Math.floor(random() * 3), // 3-5 stars
  }));
};

export const generateMockRating = (id: string): number => {
  const random = createSeededRandom(hashSeed(id + 'rating'));
  return Math.round((3 + random() * 2) * 10) / 10; // 3.0-5.0
};
