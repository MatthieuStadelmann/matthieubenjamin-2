/** One-on-one production classes: what students said, taken from the Q&A posts on Instagram. */
export interface Student {
  name: string;
  /** SoundCloud profile. Leave empty until known. */
  url: string;
  who: string;
  work: string;
  /** The line shown big. */
  quote: string;
  /** The full Q&A, in the order it was asked. */
  qa: { q: string; a: string }[];
}

export const classesIntro =
  'One-on-one techno production classes in Ableton Live: from a first track to mixing and a workflow that makes producing fun. Here is what some of my students say.';

export const students: Student[] = [
  {
    name: 'Gioski',
    url: 'https://soundcloud.com/gioskimusic',
    who: 'DJ and producer from Lausanne, resident at Le Zoo in Geneva and co-founder of Club François.',
    work: '5 sessions, 10 hours: simplifying a highly technical workflow and making production more efficient and enjoyable.',
    quote: 'Discovering a much more elegant workflow that changed how I approach music production.',
    qa: [
      { q: 'Why one-on-one classes?', a: 'I was stuck both in the artistic and mixing process. I needed a fresh perspective to break through.' },
      { q: 'What did you enjoy most?', a: 'Discovering a much more elegant workflow that changed how I approach music production.' },
      { q: 'What have you improved?', a: 'My workflow. It’s now more structured and efficient, which has elevated my creative process.' },
      { q: 'Favourite track from the classes?', a: 'Wildchime, which was released on Pulse Records.' },
      { q: 'What could be improved?', a: 'The classes aren’t really for beginners. Maybe a more introductory level could help others.' },
    ],
  },
  {
    name: 'ANouch',
    url: 'https://soundcloud.com/anouchdj',
    who: 'Belgian DJ and producer based in Lausanne, curator of Electric Playground at Folklor.',
    work: 'Switching from Logic to Ableton, and building confidence in the production process.',
    quote: 'When I switched from Logic to Ableton, I realized I needed help. Honestly, I’ve needed it for a long time and regret not signing up for classes earlier!',
    qa: [
      { q: 'Why one-on-one classes?', a: 'When I switched from Logic to Ableton, I realized I needed help. Honestly, I’ve needed it for a long time and regret not signing up for classes earlier!' },
      { q: 'What did you enjoy most?', a: 'The studio and Matthieu’s teaching skills.' },
      { q: 'What have you improved?', a: 'My workflow and confidence in the production process.' },
      { q: 'Favourite track from the classes?', a: 'A remix for two amazing artists: Coss & Peter Schumann – Cuordimela, released on Kiosk ID, the label of the Berlin club KaterBlau.' },
      { q: 'What would you tell someone considering the classes?', a: 'Go for it, you won’t regret it! :-)' },
      { q: 'What would you like to explore next?', a: 'Frankly, I still have so much to explore and improve! Ableton offers endless possibilities, and the learning never stops.' },
    ],
  },
  {
    name: 'Prismal',
    url: '',
    who: 'Portuguese DJ and producer based in Lausanne, co-founder of the Le Dojo collective.',
    work: 'From complete beginner to finding his own sound and a workflow he enjoys.',
    quote: 'The insights, vision about techno production, advice on refining your workflow, learning to work with limitations, and the knowledge of an actual audio professional were where I found the most value.',
    qa: [
      { q: 'Why one-on-one classes?', a: 'I probably opened Ableton 4 or 5 times in the past few years. Each time, I got discouraged after a few hours because everything seemed so complex. I had already listened to and played Matthieu’s music, so when I saw that he was offering 1-on-1 production classes, I set it as my yearly goal to learn Ableton and start searching for my own sound.' },
      { q: 'What did you enjoy most?', a: 'I loved that the classes weren’t too technically focused. The technical stuff, like the basics of Ableton and various production techniques, can be easily learned online. However, the insights, vision about techno production, advice on refining your workflow, learning to work with limitations, and the knowledge of an actual audio professional were where I found the most value. I also liked that I had time to work on my own between sessions. Each session allowed me to make huge leaps in my learning journey, as it was easy to identify which areas to work on. The book recommendations were the cherry on top.' },
      { q: 'What have you improved?', a: 'To be honest, everything. Looking back, I was a complete beginner, which turned out to be a good thing because most of the exchanges we had in your studio have really stuck with me. They were key to helping me find a good workflow that allows me to enjoy producing.' },
      { q: 'Favourite track from the classes?', a: 'Phaselock, which is still unreleased, is my favorite because it’s the first. Who knows, maybe I’ll release it someday.' },
      { q: 'What would you tell someone considering the classes?', a: 'Go ahead, get in touch!' },
      { q: 'What could be improved?', a: 'I think using track breakdown examples to discuss certain topics would be helpful.' },
    ],
  },
  {
    name: 'POSIIR',
    url: '',
    who: 'DJ from Vevey, member of the Nachtfalter collective and resident at Club François.',
    work: '5 sessions, 10 hours: a track made from scratch, ready to play at a club night, and a base to keep producing alone.',
    quote: 'Matthieu is an enthusiastic teacher who takes the time to show things off and explain how things work. I can only recommend.',
    qa: [
      { q: 'Why one-on-one classes?', a: 'I wanted to discover production with someone who could guide me from the start, so that I’d have the right reflexes and a solid base right from the start.' },
      { q: 'What did you enjoy most?', a: 'I loved doing one track from start to finish and being able to play it. And discovering the production with Matthieu’s skills.' },
      { q: 'What have you improved?', a: 'For the moment, a bit of everything because I’m just starting out in production.' },
      { q: 'Favourite track from the classes?', a: 'I created my first track, which I play from time to time but which has never been released.' },
      { q: 'What would you tell someone considering the classes?', a: 'Matthieu is an enthusiastic teacher who takes the time to show things off and explain how things work. I can only recommend.' },
      { q: 'What could be improved?', a: 'Honestly, your courses are perfect Matth <3' },
    ],
  },
  {
    name: 'art.ic',
    url: '',
    who: 'Resident DJ at Nebula Collectiv, known for deep, psychedelic techno.',
    work: 'A year of classes, lately on mixing and workflow, ahead of his EP Abyssal Jungle.',
    quote: 'I go from a track that sounds pretty good to a track that sounds great. He takes the time needed to get to the desired result.',
    qa: [
      { q: 'Why one-on-one classes?', a: 'To improve faster on Ableton. Later, I took some lessons when I was struggling with mixing, for example.' },
      { q: 'What did you enjoy most?', a: 'Matthieu’s experience in mixing is incredible. Every lesson I learn new things. I go from a track that sounds pretty good to a track that sounds great. He takes the time needed to get to the desired result.' },
      { q: 'What have you improved?', a: 'Mixing in general.' },
      { q: 'Favourite track from the classes?', a: 'My EP Abyssal Jungle. I wasn’t happy with the mixing, so I took some lessons with Matthieu to mix the tracks. Now it’s ready, and I’m excited to share it.' },
      { q: 'What would you tell someone considering the classes?', a: 'These courses allow you to progress so much faster. There are tutorials out there, but they don’t really solve the problems; they can often be discouraging.' },
      { q: 'What could be improved?', a: 'Everything is perfect!!' },
    ],
  },
];
