import type { Gig } from './gigs';

/**
 * A flyer in the Flyers section: the night it was for, said like a gig, and
 * its image. Files live in public/images/flyers/<slug>.webp and
 * <slug>-thumb.webp.
 */
export interface Flyer extends Pick<Gig, 'date' | 'event' | 'venue' | 'city'> {
  slug: string;
  /** Thumbnail size in pixels, so the grid doesn't jump while images load. */
  width: number;
  height: number;
  /** Comes up high in the Flyers section, right after the newest row, whatever its date: the big nights (Jeff Mills). */
  featured?: boolean;
  /** Event series whose flyers look alike (e.g. GRANUM): the grid never stacks two of them. */
  series?: string;
}

/** Flyers for the Flyers section, newest first; `featured` ones come up right after the newest row. */
export const flyers: Flyer[] = [
  { date: '19.09.2026', event: 'SENSO NACHT, b2b James Cherry', venue: 'Sensorium', city: 'Berlin (DE)', slug: '2026-09-19-sensorium-senso-nacht', width: 800, height: 1000 },
  { date: '31.10.2025', event: 'BFF Vol.3, f2f Gioski', venue: 'Zoo', city: 'Geneva (CH)', slug: '2025-10-31-zoo-bff-vol3', width: 800, height: 998 },
  { date: '02.08.2024', event: 'ANIMAL FARM, b2b Marsch', venue: 'Giri', city: 'Berlin (DE)', slug: '2024-08-02-giri-animal-farm', width: 800, height: 1422 },
  { date: '21.06.2024', event: 'w/ Alex Nantaya, b2b Posiir', venue: 'Le Bourg', city: 'Lausanne (CH)', slug: '2024-06-21-le-bourg-b2b-posiir', width: 800, height: 1000 },
  { date: '01.06.2024', event: 'Bear\'lin Station 026, w/ Philippa Pacho', venue: 'Heat Club', city: 'Sion (CH)', slug: '2024-06-01-heat-club-bearlin-station', width: 800, height: 419 },
  { date: '03.05.2024', event: 'Techno, w/ Helena Hauff', venue: 'D! Club', city: 'Lausanne (CH)', slug: '2024-05-03-d-club-helena-hauff', width: 800, height: 417 },
  { date: '20.04.2024', event: 'Electron Festival, closing set w/ John Collins', venue: 'Sonic Meteor', city: 'Geneva (CH)', slug: '2024-04-20-electron-festival', width: 600, height: 850 },
  { date: '22.03.2024', event: 'm4music Demotape Clinic, selected in Electronic', venue: 'Schiffbau', city: 'Zurich (CH)', slug: '2024-03-22-m4music-demotape-clinic', width: 400, height: 400 },
  { date: '23.02.2024', event: 'Mad Katz x Adroit, w/ Oscar Mulero', venue: 'Hive Club', city: 'Zurich (CH)', slug: '2024-02-23-hive-mad-katz-adroit', width: 800, height: 800 },
  { date: '01.12.2023', event: 'Temporal Variation, DJ set', venue: 'Music Sounds Better With Books', city: 'Lausanne (CH)', slug: '2023-12-01-msbwb-temporal-variation', width: 800, height: 800 },
  { date: '10.11.2023', event: 'Techno Legends, w/ Shed', venue: 'Le Zoo (Usine)', city: 'Geneva (CH)', slug: '2023-11-10-zoo-techno-legends', width: 800, height: 419 },
  { date: '20.10.2023', event: 'RESET, w/ Adriana Lopez', venue: 'La Gravière', city: 'Geneva (CH)', slug: '2023-10-20-graviere-reset', width: 800, height: 800 },
  { date: '22.09.2023', event: 'Temporal Variation, w/ Alex Nantaya, Posiir b2b 2LPE', venue: 'Le Bourg', city: 'Lausanne (CH)', slug: '2023-09-22-le-bourg-temporal-variation', width: 800, height: 1000 },
  { date: '09.09.2023', event: 'Adroit x Ostklang', venue: 'Ostklang', city: '', slug: '2023-09-09-ostklang-adroit', width: 800, height: 800 },
  { date: '30.06.2023', event: 'GRANUM, w/ Mareena, Alex Nantaya', venue: 'La Gravière', city: 'Geneva (CH)', slug: '2023-06-30-graviere-granum', series: 'GRANUM', width: 800, height: 421 },
  { date: '02.06.2023', event: 'Chocolate Festival, w/ Len Faki', venue: 'D! Club', city: 'Lausanne (CH)', slug: '2023-06-02-chocolate-festival', width: 800, height: 1131 },
  { date: '31.03.2023', event: 'Modul, w/ Freddy K', venue: 'Le Zoo (Usine)', city: 'Geneva (CH)', slug: '2023-03-31-zoo-modul', width: 800, height: 419 },
  { date: '17.02.2023', event: 'GRANUM, w/ Paranoid London (live)', venue: 'La Gravière', city: 'Geneva (CH)', slug: '2023-02-17-graviere-granum', series: 'GRANUM', width: 800, height: 421 },
  { date: '15.01.2023', event: 'Adroit x Bagatelle Afterhours, w/ Alex Nantaya', venue: 'Bagatelle', city: 'Zurich (CH)', slug: '2023-01-15-bagatelle-adroit-afterhours', width: 800, height: 450 },
  { date: '14.01.2023', event: 'Adroit x Zinkbad, w/ Henning Baer, MARRØN', venue: 'Zinkbad Eventhalle', city: 'Zurich (CH)', slug: '2023-01-14-zinkbad-adroit', width: 800, height: 450 },
  { date: '11.11.2022', event: 'Techno, opening for Marcel Dettmann', venue: 'D! Club', city: 'Lausanne (CH)', slug: '2022-11-11-d-club-marcel-dettmann', width: 800, height: 419 },
  { date: '28.10.2022', event: 'Club François, w/ Posiir, Atønal', venue: '', city: 'Geneva (CH)', slug: '2022-10-28-club-francois', width: 800, height: 419 },
  { date: '15.10.2022', event: 'Adroit x OKE Basel, w/ Dicanio & Djamzer, Jacom, Jelena', venue: 'Offene Kirche Elisabethen', city: 'Basel (CH)', slug: '2022-10-15-oke-basel-adroit', width: 800, height: 420 },
  { date: '08.09.2022', event: 'Modular Festival, w/ Mike Väth', venue: 'Open air', city: 'Langnau im Emmental (CH)', slug: '2022-09-08-modular-festival', width: 800, height: 423 },
  { date: '29.07.2022', event: 'Temporal Variation, w/ Alex Nantaya, Jelena', venue: 'Folklor', city: 'Lausanne (CH)', slug: '2022-07-29-folklor-temporal-variation', width: 800, height: 450 },
  { date: '14.05.2022', event: 'INDUS, w/ Tim Tama', venue: 'Zoo', city: 'Geneva (CH)', slug: '2022-05-14-zoo-indus', width: 800, height: 419 },
  { date: '28.01.2022', event: 'Adroit, w/ Nastia', venue: 'Nordstern', city: 'Basel (CH)', slug: '2022-01-28-nordstern-adroit', width: 554, height: 554 },
  { date: '21.01.2022', event: 'Techno!, w/ Kobosil', venue: 'D! Club', city: 'Lausanne (CH)', slug: '2022-01-21-d-club-kobosil', width: 800, height: 419 },
  { date: '14.01.2022', event: 'Temporal Variation x Emphasis', venue: 'Folklor', city: 'Lausanne (CH)', slug: '2022-01-14-folklor-temporal-variation-emphasis', width: 800, height: 450 },
  { date: '18.11.2021', event: 'Temporal Variation, w/ Ieva', venue: 'Folklor', city: 'Lausanne (CH)', slug: '2021-11-18-folklor-temporal-variation-ieva', width: 800, height: 450 },
  { date: '05.11.2021', event: 'Opening for Jeff Mills', venue: 'D! Club', city: 'Lausanne (CH)', slug: '2021-11-05-d-club-jeff-mills', width: 724, height: 1024, featured: true },
  { date: '28.08.2021', event: 'Adroit Welcome Back Marathon', venue: 'Amboss Rampe', city: 'Zurich (CH)', slug: '2021-08-28-amboss-rampe-adroit-marathon', width: 800, height: 450 },
  { date: '06.03.2020', event: 'Temporal Variation, w/ Olan! (live)', venue: 'Le Romandie', city: 'Lausanne (CH)', slug: '2020-03-06-le-romandie-temporal-variation-olan', width: 800, height: 418 },
  { date: '10.10.2019', event: 'Temporal Variation Vol. 1', venue: 'Folklor', city: 'Lausanne (CH)', slug: '2019-10-10-folklor-temporal-variation-vol1', width: 800, height: 800 },
  { date: '24.07.2019', event: 'House of Whood, w/ La Blaze, Askemwhy (as Matthieu Stadelmann)', venue: 'Folklor', city: 'Lausanne (CH)', slug: '2019-07-24-folklor-house-of-whood', width: 800, height: 450 },
];
