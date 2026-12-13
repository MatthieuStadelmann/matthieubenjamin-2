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

export const classesIntro = 'One-on-one techno production classes, online, in Ableton Live.';

/**
 * What the classes are, in Matthieu's own words and tone: two paragraphs, one
 * per column in the Production classes section (like About).
 */
export const classesPitch: string[] = [
  'My workflow is all about reducing friction, so I can keep trying ideas. I show you the techniques I use to get started quickly, and how I sketch most of my tracks: a set of sounds I sample from my favorite machines and use in my template to build a first draft fast.',
  'Then I show you how I set up my mixing template, to bring those ideas to life and achieve a professional sound. Once you have a few sketches, we mostly work on them together: mixing them and making them better, until they sound the way you want :)',
];

/**
 * The questions in the Production classes section, in the order shown. Only facts Matthieu has
 * confirmed; add his answers here as they come (session length…).
 */
export const classesQuestions: { question: string; answer: string }[] = [
  {
    question: 'What level do I need?',
    answer: 'Beginner or intermediate.',
  },
  {
    question: 'In which language?',
    answer: 'French or English.',
  },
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
    answer: 'Price on request.',
  },
];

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
