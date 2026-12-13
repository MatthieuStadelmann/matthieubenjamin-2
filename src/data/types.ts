/** A link to an external platform (Bandcamp, SoundCloud, YouTube…). */
export type Url = `https://${string}`;

export interface Gig {
  /** Display date, DD.MM.YYYY */
  date: string;
  /** Event name, optionally with the headliner ("Techno, w/ Helena Hauff"). */
  event: string;
  venue: string;
  city: string;
  url?: Url;
}

export type ReleaseKind = 'ep' | 'single' | 'compilation';

export interface Release {
  year: string;
  title: string;
  label: string;
  /** Catalogue number or format; empty when unknown. */
  catalog: string;
  kind: ReleaseKind;
  /** Bandcamp or SoundCloud. */
  url: Url;
}

export interface Support {
  year: string;
  dj: string;
  /** Mix, show or event. */
  show: string;
  /** Matthieu Benjamin track(s) played. */
  track: string;
  url: Url;
}

export type MixKind = 'club' | 'podcast';

export interface Mix {
  year: string;
  title: string;
  /** Venue, event or podcast/label. */
  where: string;
  length: string;
  kind: MixKind;
  url: Url;
}

/** A flyer on the Flyers page. Files live in public/images/flyers/<slug>.webp and <slug>-thumb.webp. */
export interface Flyer {
  date: string;
  event: string;
  venue: string;
  city: string;
  slug: string;
  /** Thumbnail size in pixels, so the grid doesn't jump while images load. */
  width: number;
  height: number;
  /** Shown larger than the rest of its row. */
  featured?: boolean;
  /** Event series whose flyers look alike (e.g. GRANUM): the grid never stacks two of them. */
  series?: string;
}
