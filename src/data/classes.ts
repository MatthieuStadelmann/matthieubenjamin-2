/** One-on-one production classes: what students said, quoted word for word from the Q&A posts on Instagram. */
export interface Student {
  name: string;
  /** SoundCloud profile. Leave empty until known. */
  url: string;
  /** Collective or club and city, a few words. */
  tag: string;
  /** Their exact words; a cut is marked with […]. */
  quote: string;
}

export const classesIntro = 'One-on-one techno production classes in Ableton Live.';

export const students: Student[] = [
  {
    name: 'Gioski',
    url: 'https://soundcloud.com/gioskimusic',
    tag: 'Le Zoo · Geneva',
    quote: 'Discovering a much more elegant workflow that changed how I approach music production.',
  },
  {
    name: 'ANouch',
    url: 'https://soundcloud.com/anouchdj',
    tag: 'Electric Playground · Lausanne',
    quote: 'Honestly, I’ve needed it for a long time and regret not signing up for classes earlier!',
  },
  {
    name: 'Prismal',
    url: 'https://soundcloud.com/prismal',
    tag: 'Le Dojo · Lausanne',
    quote: 'Each session allowed me to make huge leaps in my learning journey […]',
  },
  {
    name: 'POSIIR',
    url: 'https://soundcloud.com/anthony-riposi',
    tag: 'Nachtfalter · Vevey',
    quote: 'Matthieu is an enthusiastic teacher who takes the time to show things off and explain how things work.',
  },
  {
    name: 'art.ic',
    url: 'https://soundcloud.com/arthur-morand-378456510',
    tag: 'Nebula Collectiv',
    quote: 'I go from a track that sounds pretty good to a track that sounds great.',
  },
];
