import type { Url } from './types';
import { buildDay, toIsoDate } from '../utils/dates';

export interface Gig {
  /** Display date, DD.MM.YYYY */
  date: string;
  /** Event name, optionally with the headliner ("Techno, w/ Helena Hauff"). */
  event: string;
  venue: string;
  city: string;
  url?: Url;
}

/**
 * Selected gigs, in any order (newest first reads best). Each build sorts them
 * by date: from the gig's day on it shows under "Next", the day after under
 * "Past". With no upcoming gig the "Next" list is hidden.
 */
const gigs: Gig[] = [
  { date: '19.09.2026', event: 'SENSO NACHT, b2b James Cherry', venue: 'Sensorium', city: 'Berlin (DE)' },
  { date: '31.10.2025', event: 'BFF Vol.3, f2f Gioski', venue: 'Zoo', city: 'Geneva (CH)' },
  { date: '02.08.2024', event: 'ANIMAL FARM', venue: 'Giri', city: 'Berlin (DE)' },
  { date: '01.06.2024', event: "Bear'lin Station 026, w/ Philippa Pacho", venue: 'Heat Club', city: 'Sion (CH)' },
  { date: '03.05.2024', event: 'Techno, w/ Helena Hauff', venue: 'D! Club', city: 'Lausanne (CH)' },
  { date: '20.04.2024', event: 'Electron Festival, closing set w/ John Collins', venue: 'Sonic Meteor', city: 'Geneva (CH)' },
  { date: '23.02.2024', event: 'Mad Katz x Adroit, w/ Oscar Mulero', venue: 'Hive Club', city: 'Zurich (CH)' },
  { date: '10.11.2023', event: 'Techno Legends, w/ Shed', venue: 'Le Zoo (Usine)', city: 'Geneva (CH)' },
  { date: '20.10.2023', event: 'RESET, w/ Adriana Lopez', venue: 'La Gravière', city: 'Geneva (CH)' },
  { date: '30.06.2023', event: 'GRANUM, w/ Mareena, Alex Nantaya', venue: 'La Gravière', city: 'Geneva (CH)' },
  { date: '02.06.2023', event: 'Chocolate Festival, w/ Len Faki', venue: 'D! Club', city: 'Lausanne (CH)' },
  { date: '31.03.2023', event: 'Modul, w/ Freddy K', venue: 'Le Zoo (Usine)', city: 'Geneva (CH)' },
  { date: '17.02.2023', event: 'w/ Paranoid London (live)', venue: 'La Gravière', city: 'Geneva (CH)' },
  { date: '14.01.2023', event: 'Adroit x Zinkbad, w/ Henning Baer, MARRØN', venue: 'Zinkbad Eventhalle', city: 'Zurich (CH)' },
  { date: '11.11.2022', event: 'Techno, opening for Marcel Dettmann', venue: 'D! Club', city: 'Lausanne (CH)' },
  { date: '15.10.2022', event: 'Adroit x OKE Basel, w/ Dicanio & Djamzer, Jacom, Jelena', venue: 'Offene Kirche Elisabethen', city: 'Basel (CH)' },
  { date: '08.09.2022', event: 'Modular Festival, w/ Mike Väth', venue: 'Open air', city: 'Langnau im Emmental (CH)' },
  { date: '26.08.2022', event: 'Techno, w/ Dax J', venue: 'D! Club', city: 'Lausanne (CH)' },
  { date: '04.06.2022', event: '7 Years Adroit Weekender, w/ Stef Mendesidis (live), MARRØN', venue: 'Amboss Rampe', city: 'Zurich (CH)' },
  { date: '14.05.2022', event: 'INDUS, w/ Tim Tama', venue: 'Zoo', city: 'Geneva (CH)' },
  { date: '16.04.2022', event: 'Adroit x Fold Easter Weekend, w/ Cleric', venue: 'Amboss Rampe', city: 'Zurich (CH)' },
  { date: '28.01.2022', event: 'Adroit, w/ Nastia', venue: 'Nordstern', city: 'Basel (CH)' },
  { date: '21.01.2022', event: 'Techno!, w/ Kobosil', venue: 'D! Club', city: 'Lausanne (CH)' },
  { date: '15.01.2022', event: 'Adroit Zurich showcase', venue: 'Amboss Rampe', city: 'Zurich (CH)' },
  { date: '14.01.2022', event: 'Temporal Variation x Emphasis', venue: 'Folklor', city: 'Lausanne (CH)' },
  { date: '18.11.2021', event: 'Temporal Variation, w/ Ieva', venue: 'Folklor', city: 'Lausanne (CH)' },
  { date: '05.11.2021', event: 'Opening for Jeff Mills', venue: 'D! Club', city: 'Lausanne (CH)' },
  { date: '29.08.2021', event: 'Adroit Welcome Back Marathon, closing set', venue: 'Amboss Rampe', city: 'Zurich (CH)' },
];

const newestFirst = [...gigs].sort((a, b) => toIsoDate(b.date).localeCompare(toIsoDate(a.date)));

const isUpcoming = (gig: Gig) => toIsoDate(gig.date) >= buildDay;

/** Soonest first. */
export const upcoming = newestFirst.filter(isUpcoming).reverse();

/** Newest first. */
export const past = newestFirst.filter((gig) => !isUpcoming(gig));
