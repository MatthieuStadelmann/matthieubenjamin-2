/** One-on-one production classes: what students said, quoted word for word from the Q&A posts on Instagram. */
export interface Student {
  /** Shown exactly as written, in the mono font: as a name (Gioski), unless the artist styles it otherwise (ANouch, art.ic, eaien). */
  name: string;
  /** SoundCloud profile. Leave empty until known. */
  url: string;
  /** Their collective or club, or the labels they released on. */
  tag: string;
  /** Their exact words; a cut is marked with […]. */
  quote: string;
  /** Quoted in the Production classes section, under the steps. */
  shownInSection?: boolean;
}

/** The practical facts in one line: the hint on the classes' smiley, and for search engines. */
export const classesIntro = 'One-on-one techno production classes, online, in Ableton Live, in French or English.';

/**
 * How the classes go, in Matthieu's own words and tone, one step per row in
 * the Production classes section: a one-word label, then what happens.
 */
export const classesSteps: { label: string; text: string }[] = [
  {
    label: 'Sketch',
    text: 'My workflow is all about reducing friction, so I can keep trying ideas. I show you the techniques I use to get started quickly, and how I sketch most of my tracks: a set of sounds I sample from my favorite machines and use in my template to build a first draft fast.',
  },
  {
    label: 'Mix',
    text: 'Then I show you how to make the right decisions from the beginning, like choosing the right sources, and how I set up my mixing template to bring those ideas to life and achieve a professional sound.',
  },
  {
    label: 'Repeat',
    text: 'Once you have a few sketches, we mostly work on them together: mixing them and making them better, until they sound the way you want :)',
  },
];

export const students: Student[] = [
  {
    name: 'Gioski',
    url: 'https://soundcloud.com/gioskimusic',
    tag: 'Le Zoo',
    quote: 'Discovering a much more elegant workflow that changed how I approach music production.',
    shownInSection: true,
  },
  {
    name: 'ANouch',
    url: 'https://soundcloud.com/anouchdj',
    tag: 'Electric Playground',
    quote: 'Honestly, I’ve needed it for a long time and regret not signing up for classes earlier!',
    shownInSection: true,
  },
  {
    name: 'Prismal',
    url: 'https://soundcloud.com/prismal',
    tag: '33 Records',
    quote: 'Each session allowed me to make huge leaps in my learning journey […]',
    shownInSection: true,
  },
  {
    name: 'Posiir',
    url: 'https://soundcloud.com/anthony-riposi',
    tag: 'Nachtfalter',
    quote: 'Matthieu is an enthusiastic teacher who takes the time to show things off and explain how things work.',
    shownInSection: true,
  },
  {
    name: 'art.ic',
    url: 'https://soundcloud.com/arthur-morand-378456510',
    tag: 'BCCO',
    quote: 'I go from a track that sounds pretty good to a track that sounds great.',
    shownInSection: true,
  },
  {
    name: 'eaien',
    url: 'https://soundcloud.com/eaien',
    tag: 'KR Records',
    quote: 'Matthieu provided great insights into his production process, from creative ideation to technical mixing techniques. His demeanour was approachable, passionate and encouraging!',
    shownInSection: true,
  },
];
