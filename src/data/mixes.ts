import type { Url } from './types';

export type MixKind = 'club' | 'podcast';

export interface Mix {
  year: string;
  title: string;
  /** Venue, event or podcast/label. */
  where: string;
  length: string;
  kind: MixKind;
  url: Url;
  /** One of the favourites the player dock has ready to play on arrival, picked at random per visit. */
  favourite?: boolean;
}

/**
 * Matthieu Benjamin's own recordings, newest first. `favourite`: one of them
 * waits in the player dock, ready to play, when the visitor arrives.
 */
export const mixes: Mix[] = [
  // Club recordings
  { kind: 'club', year: '2024', title: 'HÖR Berlin', where: 'HÖR, Berlin', length: '54:00', url: 'https://soundcloud.com/matthieubenjamin/matthieu-benjamin-hor-berlin-10122024', favourite: true },
  { kind: 'club', year: '2024', title: "Opening set, Bear'lin Station", where: 'Heat Club, Sion', length: '1:59:39', url: 'https://soundcloud.com/matthieubenjamin/matthieu-benjamin-bearlin-station-02-06-2024', favourite: true },
  { kind: 'club', year: '2024', title: 'Closing set, Electron Festival', where: 'Electron Festival, Geneva', length: '2:25:52', url: 'https://soundcloud.com/matthieubenjamin/matthieu-benjamin-electron-festival-20-04-2024', favourite: true },
  { kind: 'club', year: '2022', title: 'Opening set, Offene Kirche Elisabethen', where: 'Basel', length: '1:24:48', url: 'https://soundcloud.com/matthieubenjamin/matthieu-benjamin-at-offene-kirche-elisabethen-15-10-2022', favourite: true },
  { kind: 'club', year: '2021', title: 'Closing set, Adroit Welcome Back Marathon', where: 'Amboss Rampe, Zurich', length: '1:24:07', url: 'https://soundcloud.com/matthieubenjamin/live-at-amboss-rampe-29-08-2021' },
  { kind: 'club', year: '2020', title: 'Opening set', where: 'D! Club, Lausanne', length: '59:24', url: 'https://soundcloud.com/matthieubenjamin/live-at-d-club-03-07-2020' },

  // Podcasts
  { kind: 'podcast', year: '2024', title: 'EXTEND Podcast 043', where: 'EXTEND Records', length: '1:00:22', url: 'https://soundcloud.com/extendmusic/extend-podcast-043-matthieu-benjamin' },
  { kind: 'podcast', year: '2024', title: 'IA Podcast 205', where: 'Illegal Alien Records', length: '1:00:40', url: 'https://soundcloud.com/illegal-alien-records/ia-podcast-205-matthieu-benjamin' },
  { kind: 'podcast', year: '2024', title: 'BashTech Radio 65, guest mix', where: 'BashTech Radio', length: '59:59', url: 'https://soundcloud.com/aztekan/bashtech-radio-65-matthieu-benjamin-guest-mix' },
  { kind: 'podcast', year: '2023', title: 'Techno Cartel 081', where: 'Techno Cartel Podcast', length: '57:01', url: 'https://soundcloud.com/carteltechno/matthieu-benjamin-x-techno-cartel-081' },
];
