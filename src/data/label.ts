import type { Url } from './types';

/** Temporal Variation, the label. */
export const label = {
  name: 'Temporal Variation',
  intro: 'Founded in 2019 as an event series, Temporal Variation grew into a label run as a space for collaboration.',
  url: 'https://temporalvariation.bandcamp.com' as Url,
  /** Who made the label's artwork, credited under the intro with a link to their site. */
  artwork: { by: 'Dennis Moya Razafimandimby', url: 'https://dennismoya.co/' as Url },
  founded: '2019',
};

/** A record sold on the label's Bandcamp store (temporalvariation.bandcamp.com/merch). */
export interface Vinyl {
  title: string;
  /** Empty for a various-artists record. */
  artist: string;
  catalog: string;
  /** The record's Bandcamp page, where the vinyl is bought. */
  url: Url;
  /** Photos of sleeve + record, 900×900: public/images/vinyl/<slug>.webp (front)
   *  and <slug>-back.webp (back, with the tracklist). */
  slug: string;
}

/** Newest first. Prices and stock stay on Bandcamp. */
export const vinyls: Vinyl[] = [
  {
    title: 'Sex Drive',
    artist: 'Matthieu Benjamin',
    catalog: 'TV003',
    url: 'https://temporalvariation.bandcamp.com/album/sex-drive',
    slug: 'sex-drive',
  },
  {
    title: 'Hieros Gamos',
    artist: 'Magna Pia',
    catalog: 'TV002',
    url: 'https://temporalvariation.bandcamp.com/album/hieros-gamos',
    slug: 'hieros-gamos',
  },
  {
    title: 'Temporal Variation VA001',
    artist: '',
    catalog: 'TV001',
    url: 'https://temporalvariation.bandcamp.com/album/temporal-variation-va001',
    slug: 'temporal-variation-va001',
  },
];
