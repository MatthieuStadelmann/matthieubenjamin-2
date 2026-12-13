/** One-on-one production classes: what students said, quoted word for word from the Q&A posts on Instagram. */
export interface Student {
  /** Shown exactly as written, in the mono font: capitals, unless the artist styles it otherwise (art.ic, eaien). */
  name: string;
  /** SoundCloud profile. Leave empty until known. */
  url: string;
  /** Their collective or club, or the labels they released on. */
  tag: string;
  /** Their exact words; a cut is marked with […]. */
  quote: string;
}

export const classesIntro = 'One-on-one techno production classes in Ableton Live.';

export const students: Student[] = [
  {
    name: 'GIOSKI',
    url: 'https://soundcloud.com/gioskimusic',
    tag: 'Le Zoo',
    quote: 'Discovering a much more elegant workflow that changed how I approach music production.',
  },
  {
    name: 'ANOUCH',
    url: 'https://soundcloud.com/anouchdj',
    tag: 'Electric Playground',
    quote: 'Honestly, I’ve needed it for a long time and regret not signing up for classes earlier!',
  },
  {
    name: 'PRISMAL',
    url: 'https://soundcloud.com/prismal',
    tag: '33 Records',
    quote: 'Each session allowed me to make huge leaps in my learning journey […]',
  },
  {
    name: 'POSIIR',
    url: 'https://soundcloud.com/anthony-riposi',
    tag: 'Nachtfalter',
    quote: 'Matthieu is an enthusiastic teacher who takes the time to show things off and explain how things work.',
  },
  {
    name: 'art.ic',
    url: 'https://soundcloud.com/arthur-morand-378456510',
    tag: 'BCCO',
    quote: 'I go from a track that sounds pretty good to a track that sounds great.',
  },
  {
    name: 'eaien',
    url: 'https://soundcloud.com/eaien',
    tag: 'KR Records',
    quote: 'Matthieu provided great insights into his production process, from creative ideation to technical mixing techniques. His demeanour was approachable, passionate and encouraging!',
  },
];

/**
 * The questions on /classes/, in the order shown. Only facts Matthieu has
 * confirmed; add his answers here as they come (level, topics, session length…).
 */
export const classesQuestions: { question: string; answer: string }[] = [
  {
    question: 'Online or in person?',
    answer: 'Online, one-on-one.',
  },
  {
    question: 'Which software?',
    answer: 'Ableton Live.',
  },
  {
    question: 'How much does it cost?',
    answer: 'On request: write and you’ll get the price.',
  },
  {
    question: 'How do I book?',
    answer: 'By email, with “Book a class” below. Say where you’re at with production and what you’d like to work on.',
  },
];
