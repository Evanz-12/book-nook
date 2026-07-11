import { Book } from '../types';
import {
  generateMockPrice,
  generateMockRating,
  generateMockReviews,
} from '../utils/seededMock';

interface MockBookSeed {
  slug: string;
  title: string;
  author: string;
  isbn: string;
  description: string;
  // Matches a Category["query"] from constants/categories.ts so Home can
  // show a genre-appropriate shelf while the live fetch for that genre loads.
  category: string;
}

// "?default=false" makes Open Library return a real 404 for a missing
// cover instead of its own blank placeholder image, so our CoverImage
// component's onError fallback actually fires instead of rendering a
// blank box that looks broken.
const coverByIsbn = (isbn: string): string =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg?default=false`;

const MYSTERY = 'subject:mystery';
const ROMANCE = 'subject:romance';
const SCI_FI = 'subject:science_fiction';
const BIOGRAPHY = 'subject:biography';

// Seed catalog shown on Home while the live Open Library search resolves,
// so the shelf is never empty on first load and switching genre chips
// always has something on-genre to show immediately. Price, rating, and
// reviews are generated the same deterministic way as live API results
// (see utils/seededMock.ts); only title/author/cover/description/category
// are curated here. Ids are namespaced "mock-" so useBookDetails resolves
// them locally instead of hitting the network.
const MOCK_BOOK_SEEDS: MockBookSeed[] = [
  // --- Mystery ---
  {
    slug: 'the-adventures-of-sherlock-holmes',
    title: 'The Adventures of Sherlock Holmes',
    author: 'Arthur Conan Doyle',
    isbn: '9781503275919',
    description:
      'Twelve classic cases find Holmes and Watson unraveling blackmail, disguise, and murder on the foggy streets of Victorian London.',
    category: MYSTERY,
  },
  {
    slug: 'and-then-there-were-none',
    title: 'And Then There Were None',
    author: 'Agatha Christie',
    isbn: '9780062073488',
    description:
      'Ten strangers are lured to an isolated island, each hiding a secret, and are killed off one by one in this genre-defining whodunit.',
    category: MYSTERY,
  },
  {
    slug: 'murder-on-the-orient-express',
    title: 'Murder on the Orient Express',
    author: 'Agatha Christie',
    isbn: '9780062693662',
    description:
      'Detective Hercule Poirot must find a killer among a trainful of suspects after a passenger is found stabbed in his locked compartment.',
    category: MYSTERY,
  },
  {
    slug: 'the-hound-of-the-baskervilles',
    title: 'The Hound of the Baskervilles',
    author: 'Arthur Conan Doyle',
    isbn: '9781420951238',
    description:
      'A supposed curse and a spectral hound terrorize the Baskerville family, drawing Sherlock Holmes to the mists of Dartmoor.',
    category: MYSTERY,
  },
  {
    slug: 'gone-girl',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    isbn: '9780307588364',
    description:
      'When Amy Dunne vanishes on her wedding anniversary, her husband becomes the prime suspect in a marriage that is far darker than it looks.',
    category: MYSTERY,
  },
  {
    slug: 'the-girl-with-the-dragon-tattoo',
    title: 'The Girl with the Dragon Tattoo',
    author: 'Stieg Larsson',
    isbn: '9780307454546',
    description:
      'A disgraced journalist and a fierce hacker investigate a decades-old disappearance that uncovers a family\'s buried crimes.',
    category: MYSTERY,
  },
  {
    slug: 'in-cold-blood',
    title: 'In Cold Blood',
    author: 'Truman Capote',
    isbn: '9780679745587',
    description:
      'Capote\'s true-crime account reconstructs the brutal 1959 murder of a Kansas farm family and the manhunt that followed.',
    category: MYSTERY,
  },
  {
    slug: 'the-big-sleep',
    title: 'The Big Sleep',
    author: 'Raymond Chandler',
    isbn: '9780394758282',
    description:
      'Private eye Philip Marlowe is pulled into blackmail, pornography, and murder while working a simple case for a wealthy family.',
    category: MYSTERY,
  },
  {
    slug: 'rebecca',
    title: 'Rebecca',
    author: 'Daphne du Maurier',
    isbn: '9780380778553',
    description:
      'A young bride moves into her husband\'s estate only to find the memory of his first wife, Rebecca, still haunting every room.',
    category: MYSTERY,
  },
  {
    slug: 'the-da-vinci-code',
    title: 'The Da Vinci Code',
    author: 'Dan Brown',
    isbn: '9780307474278',
    description:
      'A murder in the Louvre sends symbologist Robert Langdon chasing a trail of clues hidden in the work of Leonardo da Vinci.',
    category: MYSTERY,
  },
  {
    slug: 'the-silence-of-the-lambs',
    title: 'The Silence of the Lambs',
    author: 'Thomas Harris',
    isbn: '9780312924584',
    description:
      'FBI trainee Clarice Starling turns to the imprisoned Hannibal Lecter for help tracking a serial killer known as Buffalo Bill.',
    category: MYSTERY,
  },
  {
    slug: 'death-on-the-nile',
    title: 'Death on the Nile',
    author: 'Agatha Christie',
    isbn: '9780062073502',
    description:
      'A honeymoon cruise down the Nile turns deadly when a wealthy heiress is murdered, leaving Poirot a boat full of suspects.',
    category: MYSTERY,
  },
  {
    slug: 'the-woman-in-white',
    title: 'The Woman in White',
    author: 'Wilkie Collins',
    isbn: '9780143058068',
    description:
      'A mysterious woman in white sets off a tangle of identity, inheritance, and conspiracy in one of the first great mystery novels.',
    category: MYSTERY,
  },
  {
    slug: 'the-moonstone',
    title: 'The Moonstone',
    author: 'Wilkie Collins',
    isbn: '9780140437080',
    description:
      'The theft of a cursed Indian diamond from an English country house sets off one of literature\'s first detective investigations.',
    category: MYSTERY,
  },
  {
    slug: 'the-talented-mr-ripley',
    title: 'The Talented Mr. Ripley',
    author: 'Patricia Highsmith',
    isbn: '9780393332144',
    description:
      'Tom Ripley\'s trip to Italy to retrieve a wealthy heir spirals into impersonation, deceit, and murder.',
    category: MYSTERY,
  },

  // --- Romance ---
  {
    slug: 'pride-and-prejudice',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    isbn: '9780141439518',
    description:
      'Elizabeth Bennet navigates manners, marriage, and misunderstanding in Regency England, sparring with the proud Mr. Darcy until first impressions give way to something deeper.',
    category: ROMANCE,
  },
  {
    slug: 'jane-eyre',
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    isbn: '9780141441146',
    description:
      'An orphaned governess with a fierce independent streak falls for her brooding employer, Mr. Rochester, only to uncover a secret locked away in his attic.',
    category: ROMANCE,
  },
  {
    slug: 'wuthering-heights',
    title: 'Wuthering Heights',
    author: 'Emily Brontë',
    isbn: '9780141439556',
    description:
      'Heathcliff and Catherine\'s obsessive, destructive love haunts two families across the Yorkshire moors for a generation.',
    category: ROMANCE,
  },
  {
    slug: 'sense-and-sensibility',
    title: 'Sense and Sensibility',
    author: 'Jane Austen',
    isbn: '9780141439662',
    description:
      'Two sisters with very different temperaments navigate love, heartbreak, and financial ruin in search of happy endings.',
    category: ROMANCE,
  },
  {
    slug: 'persuasion',
    title: 'Persuasion',
    author: 'Jane Austen',
    isbn: '9780141439686',
    description:
      'Years after being persuaded to reject his proposal, Anne Elliot gets a second chance at love when Captain Wentworth returns.',
    category: ROMANCE,
  },
  {
    slug: 'outlander',
    title: 'Outlander',
    author: 'Diana Gabaldon',
    isbn: '9780440212560',
    description:
      'A married WWII nurse is swept back in time to 18th-century Scotland, where she falls for a Highland warrior torn between two eras.',
    category: ROMANCE,
  },
  {
    slug: 'the-notebook',
    title: 'The Notebook',
    author: 'Nicholas Sparks',
    isbn: '9780446605236',
    description:
      'A man reads the story of two young lovers separated by war and class to a woman losing her memory in a nursing home.',
    category: ROMANCE,
  },
  {
    slug: 'me-before-you',
    title: 'Me Before You',
    author: 'Jojo Moyes',
    isbn: '9780143124542',
    description:
      'A quirky small-town caregiver and the paralyzed banker she looks after form a bond that changes both of their lives.',
    category: ROMANCE,
  },
  {
    slug: 'the-fault-in-our-stars',
    title: 'The Fault in Our Stars',
    author: 'John Green',
    isbn: '9780525478812',
    description:
      'Two teenagers who meet in a cancer support group fall in love while confronting mortality with dark humor and honesty.',
    category: ROMANCE,
  },
  {
    slug: 'twilight',
    title: 'Twilight',
    author: 'Stephenie Meyer',
    isbn: '9780316015844',
    description:
      'A teenager moves to a rainy Pacific Northwest town and falls for a mysterious classmate who turns out to be a vampire.',
    category: ROMANCE,
  },
  {
    slug: 'bridget-joness-diary',
    title: "Bridget Jones's Diary",
    author: 'Helen Fielding',
    isbn: '9780140280098',
    description:
      'A year in the diary of a thirty-something Londoner juggling career, cigarettes, calories, and two very different men.',
    category: ROMANCE,
  },
  {
    slug: 'the-time-travelers-wife',
    title: "The Time Traveler's Wife",
    author: 'Audrey Niffenegger',
    isbn: '9780156029438',
    description:
      'A man with a genetic disorder that pulls him unpredictably through time tries to build a lasting marriage across the years.',
    category: ROMANCE,
  },
  {
    slug: 'emma',
    title: 'Emma',
    author: 'Jane Austen',
    isbn: '9780141439587',
    description:
      'A well-meaning but meddlesome young matchmaker learns hard lessons about love after a string of misguided schemes.',
    category: ROMANCE,
  },
  {
    slug: 'anna-karenina',
    title: 'Anna Karenina',
    author: 'Leo Tolstoy',
    isbn: '9780143035008',
    description:
      'An aristocratic woman\'s passionate affair scandalizes Russian high society and sets her on a collision course with ruin.',
    category: ROMANCE,
  },
  {
    slug: 'gone-with-the-wind',
    title: 'Gone with the Wind',
    author: 'Margaret Mitchell',
    isbn: '9781451635621',
    description:
      'Scarlett O\'Hara fights to hold onto her family plantation and her tempestuous romance with Rhett Butler as the Civil War upends the South.',
    category: ROMANCE,
  },

  // --- Sci-Fi ---
  {
    slug: '1984',
    title: '1984',
    author: 'George Orwell',
    isbn: '9780451524935',
    description:
      'Winston Smith rewrites history for a living under a surveillance state that has abolished truth, privacy, and love — until he risks everything to think for himself.',
    category: SCI_FI,
  },
  {
    slug: 'dune',
    title: 'Dune',
    author: 'Frank Herbert',
    isbn: '9780441172719',
    description:
      'On the desert planet Arrakis, young Paul Atreides is thrust into a war over the galaxy\'s most valuable resource — and his own destiny.',
    category: SCI_FI,
  },
  {
    slug: 'brave-new-world',
    title: 'Brave New World',
    author: 'Aldous Huxley',
    isbn: '9780060850524',
    description:
      'In a future engineered for stability and pleasure, one man\'s doubts threaten to unravel a society that has traded freedom for happiness.',
    category: SCI_FI,
  },
  {
    slug: 'fahrenheit-451',
    title: 'Fahrenheit 451',
    author: 'Ray Bradbury',
    isbn: '9781451673319',
    description:
      'A fireman whose job is burning books begins to question a society that has outlawed reading altogether.',
    category: SCI_FI,
  },
  {
    slug: 'the-martian',
    title: 'The Martian',
    author: 'Andy Weir',
    isbn: '9780553418026',
    description:
      'Stranded alone on Mars and presumed dead, an astronaut must use his wits and duct tape to survive until rescue arrives.',
    category: SCI_FI,
  },
  {
    slug: 'enders-game',
    title: "Ender's Game",
    author: 'Orson Scott Card',
    isbn: '9780812550702',
    description:
      'A gifted child is recruited into a brutal military training program to prepare Earth\'s defense against an alien invasion.',
    category: SCI_FI,
  },
  {
    slug: 'the-hitchhikers-guide-to-the-galaxy',
    title: "The Hitchhiker's Guide to the Galaxy",
    author: 'Douglas Adams',
    isbn: '9780345391803',
    description:
      'Moments before Earth is demolished for a hyperspace bypass, an ordinary man is swept into a wildly absurd tour of the galaxy.',
    category: SCI_FI,
  },
  {
    slug: 'neuromancer',
    title: 'Neuromancer',
    author: 'William Gibson',
    isbn: '9780441569595',
    description:
      'A washed-up hacker is hired for one last job jacking into cyberspace, in the novel that defined the cyberpunk genre.',
    category: SCI_FI,
  },
  {
    slug: 'the-war-of-the-worlds',
    title: 'The War of the Worlds',
    author: 'H.G. Wells',
    isbn: '9780486295060',
    description:
      'Martian war machines land in the English countryside, and humanity discovers just how fragile its dominance really is.',
    category: SCI_FI,
  },
  {
    slug: 'foundation',
    title: 'Foundation',
    author: 'Isaac Asimov',
    isbn: '9780553293357',
    description:
      'A mathematician who can predict the fall of a galactic empire builds a foundation of scientists to shorten the coming dark age.',
    category: SCI_FI,
  },
  {
    slug: 'do-androids-dream-of-electric-sheep',
    title: 'Do Androids Dream of Electric Sheep?',
    author: 'Philip K. Dick',
    isbn: '9780345404473',
    description:
      'A bounty hunter tasked with retiring rogue androids on a post-apocalyptic Earth starts to question what separates them from him.',
    category: SCI_FI,
  },
  {
    slug: 'the-time-machine',
    title: 'The Time Machine',
    author: 'H.G. Wells',
    isbn: '9780486284729',
    description:
      'A Victorian inventor travels far into the future and discovers what humanity has evolved — and devolved — into.',
    category: SCI_FI,
  },
  {
    slug: 'slaughterhouse-five',
    title: 'Slaughterhouse-Five',
    author: 'Kurt Vonnegut',
    isbn: '9780385333849',
    description:
      'Unstuck in time, Billy Pilgrim relives the firebombing of Dresden and his abduction by aliens in Vonnegut\'s anti-war classic.',
    category: SCI_FI,
  },
  {
    slug: 'a-wrinkle-in-time',
    title: 'A Wrinkle in Time',
    author: "Madeleine L'Engle",
    isbn: '9780312367541',
    description:
      'Three children tesser across the universe to rescue their scientist father from a planet consumed by darkness.',
    category: SCI_FI,
  },
  {
    slug: 'ready-player-one',
    title: 'Ready Player One',
    author: 'Ernest Cline',
    isbn: '9780307887443',
    description:
      'In a virtual utopia called the OASIS, a teenager hunts for a hidden Easter egg worth a fortune — and control of the whole simulation.',
    category: SCI_FI,
  },

  // --- Biography ---
  {
    slug: 'steve-jobs',
    title: 'Steve Jobs',
    author: 'Walter Isaacson',
    isbn: '9781451648539',
    description:
      'The definitive biography of Apple\'s co-founder, drawn from dozens of interviews with Jobs himself, family, friends, and rivals.',
    category: BIOGRAPHY,
  },
  {
    slug: 'the-diary-of-a-young-girl',
    title: 'The Diary of a Young Girl',
    author: 'Anne Frank',
    isbn: '9780553296983',
    description:
      'The diary Anne Frank kept while hiding from the Nazis remains one of the most personal accounts of the Holocaust ever published.',
    category: BIOGRAPHY,
  },
  {
    slug: 'long-walk-to-freedom',
    title: 'Long Walk to Freedom',
    author: 'Nelson Mandela',
    isbn: '9780316548182',
    description:
      'Mandela\'s own account of his journey from rural childhood to decades of imprisonment to the presidency of South Africa.',
    category: BIOGRAPHY,
  },
  {
    slug: 'educated',
    title: 'Educated',
    author: 'Tara Westover',
    isbn: '9780399590504',
    description:
      'Raised by survivalist parents who kept her out of school, Westover recounts her unlikely path to a PhD from Cambridge.',
    category: BIOGRAPHY,
  },
  {
    slug: 'into-the-wild',
    title: 'Into the Wild',
    author: 'Jon Krakauer',
    isbn: '9780385486804',
    description:
      'Krakauer reconstructs the life and death of Christopher McCandless, who gave away his savings to wander into the Alaskan wilderness.',
    category: BIOGRAPHY,
  },
  {
    slug: 'unbroken',
    title: 'Unbroken',
    author: 'Laura Hillenbrand',
    isbn: '9781400064168',
    description:
      'Olympic runner Louis Zamperini survives a plane crash, weeks adrift at sea, and years in Japanese POW camps during WWII.',
    category: BIOGRAPHY,
  },
  {
    slug: 'born-a-crime',
    title: 'Born a Crime',
    author: 'Trevor Noah',
    isbn: '9780399588174',
    description:
      'Trevor Noah recounts growing up mixed-race under apartheid South Africa, where his very existence was illegal.',
    category: BIOGRAPHY,
  },
  {
    slug: 'the-autobiography-of-malcolm-x',
    title: 'The Autobiography of Malcolm X',
    author: 'Malcolm X and Alex Haley',
    isbn: '9780345350688',
    description:
      'From street hustler to prison convert to civil rights leader, Malcolm X\'s own account of his transformation and assassination.',
    category: BIOGRAPHY,
  },
  {
    slug: 'i-know-why-the-caged-bird-sings',
    title: 'I Know Why the Caged Bird Sings',
    author: 'Maya Angelou',
    isbn: '9780345514400',
    description:
      'Maya Angelou\'s memoir of her turbulent childhood in the segregated South, and the trauma and resilience that shaped her voice.',
    category: BIOGRAPHY,
  },
  {
    slug: 'night',
    title: 'Night',
    author: 'Elie Wiesel',
    isbn: '9780374500016',
    description:
      'Elie Wiesel\'s harrowing memoir of surviving Auschwitz and Buchenwald as a teenager during the Holocaust.',
    category: BIOGRAPHY,
  },
  {
    slug: 'alexander-hamilton',
    title: 'Alexander Hamilton',
    author: 'Ron Chernow',
    isbn: '9780143034759',
    description:
      'Chernow\'s sweeping biography of the Founding Father whose life inspired the hit musical, from orphaned immigrant to Treasury Secretary.',
    category: BIOGRAPHY,
  },
  {
    slug: 'becoming',
    title: 'Becoming',
    author: 'Michelle Obama',
    isbn: '9781524763138',
    description:
      'Michelle Obama traces her journey from Chicago\'s South Side to the White House, and the moments in between that shaped her.',
    category: BIOGRAPHY,
  },
  {
    slug: 'the-wright-brothers',
    title: 'The Wright Brothers',
    author: 'David McCullough',
    isbn: '9781476728742',
    description:
      'The story of two bicycle mechanics from Ohio who taught the world to fly, told through their own letters and diaries.',
    category: BIOGRAPHY,
  },
  {
    slug: 'kitchen-confidential',
    title: 'Kitchen Confidential',
    author: 'Anthony Bourdain',
    isbn: '9780060899226',
    description:
      'Chef Anthony Bourdain\'s blunt, funny, and unfiltered account of life in professional kitchens.',
    category: BIOGRAPHY,
  },
  {
    slug: 'just-mercy',
    title: 'Just Mercy',
    author: 'Bryan Stevenson',
    isbn: '9780812984965',
    description:
      'A young lawyer recounts founding the Equal Justice Initiative and fighting to free wrongly condemned prisoners on death row.',
    category: BIOGRAPHY,
  },
];

const buildMockBook = (seed: MockBookSeed): Book => {
  const id = `mock-${seed.slug}`;
  return {
    id,
    title: seed.title,
    author: seed.author,
    price: generateMockPrice(id),
    cover: coverByIsbn(seed.isbn),
    description: seed.description,
    rating: generateMockRating(id),
    reviews: generateMockReviews(id),
    category: seed.category,
  };
};

export const MOCK_BOOKS: Book[] = MOCK_BOOK_SEEDS.map(buildMockBook);

// "All" is the broad/default chip (query 'fiction') and shows the full
// shelf; the other genre chips filter down to just their category's seed
// books.
export const getMockBooksForQuery = (query: string): Book[] =>
  query === 'fiction'
    ? MOCK_BOOKS
    : MOCK_BOOKS.filter((book) => book.category === query);
