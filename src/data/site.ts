import type { Url } from './types';
import { releases } from './releases';
import { buildDay, toIsoDate, toLongDate } from '../utils/dates';

export const site = {
  name: 'Matthieu Benjamin',
  title: 'Matthieu Benjamin — Techno DJ & Producer',
  description:
    'Swiss techno DJ and producer based in Berlin. Founder of Temporal Variation. Dark, atmospheric and psychedelic techno. One-on-one production classes online.',
  email: 'info@matthieubenjamin.com',
  /**
   * The picture link previews show (WhatsApp, Instagram, Facebook, X…): the
   * latest cover centred on black, at the 1200×630 every platform expects.
   */
  ogImage: {
    src: '/images/og-between-the-devil-1200x630.jpg',
    width: 1200,
    height: 630,
    alt: 'Cover of Between the Devil and the Deep by Matthieu Benjamin, on Temporal Variation',
  },
  /** For the structured data; the description says the same in words. */
  genres: ['Techno', 'Dark techno', 'Psychedelic techno'],
  nationality: 'Switzerland',
  basedIn: { city: 'Berlin', country: 'DE' },
};

/**
 * The two ways to get in touch: Book me (a gig), the menu's button, and Book a
 * class, in the Production classes section. Same inbox, the subject tells them
 * apart.
 */
export const bookings = {
  gig: { label: 'Book me', href: `mailto:${site.email}?subject=Booking` },
  classes: { label: 'Book a class', href: `mailto:${site.email}?subject=Production%20classes` },
};

/** Footer links, in display order. */
export const socials: { label: string; url: Url }[] = [
  { label: 'Soundcloud', url: 'https://soundcloud.com/matthieubenjamin' },
  { label: 'Bandcamp', url: 'https://temporalvariation.bandcamp.com' },
  { label: 'Instagram', url: 'https://www.instagram.com/matthieubenjamin_' },
  { label: 'Resident Advisor', url: 'https://ra.co/dj/matthieubenjamin' },
];

/** Profiles on music platforms, not shown on the page: listed in the structured
 *  data (with the footer links) so search engines and AI assistants know they
 *  are the same artist as this site. */
export const musicPlatformProfiles: { label: string; url: Url }[] = [
  { label: 'Beatport', url: 'https://www.beatport.com/artist/matthieu-benjamin/1051607' },
  { label: 'Spotify', url: 'https://open.spotify.com/artist/2Z6vgh8GSqutnf3sS2UUCu' },
  { label: 'Apple Music', url: 'https://music.apple.com/us/artist/matthieu-benjamin/1618735864' },
];

/**
 * Opening screen: the release it shows, found in releases.ts by its Bandcamp
 * link (catalogue numbers repeat: 'Digital', or '' when unknown); its entry
 * there needs a `date`. Swap it for the next one when there is one.
 */
const featuredUrl = 'https://temporalvariation.bandcamp.com/album/between-the-devil-and-the-deep-2';
const featured = releases.find((release) => release.url === featuredUrl);
if (!featured?.date) throw new Error(`site.ts: releases.ts has no release ${featuredUrl} with a date`);
export const featuredRelease = { ...featured, date: featured.date };

/** From the release day on (at the next nightly build), the site says "out now"
 *  instead of "pre-order". */
export const isFeaturedReleaseOut = toIsoDate(featuredRelease.date) <= buildDay;

const featuredReleaseSentence = isFeaturedReleaseOut
  ? `Its latest release is his own EP, ${featuredRelease.title}, released on ${toLongDate(featuredRelease.date)}.`
  : `Its next release is his own EP, ${featuredRelease.title}, out on ${toLongDate(featuredRelease.date)}.`;

export const featuredSet = {
  title: 'Matthieu Benjamin | HÖR',
  subtitle: 'Live from HÖR Berlin',
  youtubeId: 'IzO_8uo7WBo',
  /** From the YouTube page; Google needs both for video results. ISO 8601. */
  uploadDate: '2024-12-10T12:04:47-08:00',
  duration: 'PT54M11S',
};

export const bio: string[] = [
  'Matthieu Benjamin is a Swiss techno DJ and producer based in Berlin. Driven by a search for rare and unconventional sounds, he plays and produces dark, atmospheric and psychedelic techno. His path took a decisive turn in 2019, when he started playing Swiss clubs and founded Temporal Variation.',
  'Behind the decks, he has played D! Club, Folklor, Le Zoo, La Gravière, Nordstern, Hive and Zinkbad in Switzerland and Sensorium in Berlin. Along the way he has shared line-ups with Jeff Mills, Marcel Dettmann, Kobosil, Nastia, Len Faki, Freddy K, Helena Hauff and Oscar Mulero.',
  'As a producer, he has released on Olympian, Newrhythmic, Illegal Alien, Anaøh, Immaterial.Archives, Eclectic Limited and Adroit, with close to 40 tracks out in 2023. In 2024, "Depraved" was selected for the m4music Demotape Clinic in Zurich, in the Electronic category. His music has been played at Awakenings, Berghain, Fabric and Bassiani, and supported by Richie Hawtin, DVS1, Rødhåd, Adriana Lopez, Kr!z and Laurent Garnier.',
  `Temporal Variation began as an event series and grew into a label run as a space for collaboration. ${featuredReleaseSentence}`,
];
