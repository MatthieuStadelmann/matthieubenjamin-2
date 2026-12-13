import type { Url } from './types';

export interface Support {
  year: string;
  dj: string;
  /** Mix, show or event. */
  show: string;
  /** Matthieu Benjamin track(s) played. */
  track: string;
  url: Url;
}

/** Selected mixes featuring Matthieu Benjamin tracks — newest first. */
export const support: Support[] = [
  { year: '2026', dj: 'Setaoc Mass', show: 'Monument podcast MNMT 547', track: 'Staring into Space', url: 'https://soundcloud.com/monument-podcast/mnmt-547-setaoc-mass' },
  { year: '2025', dj: 'Wata Igarashi', show: 'Reclaim Your City 625', track: 'Damned Soul', url: 'https://soundcloud.com/reclaim-your-city/reclaim-your-city-625-wata-igarashi' },
  { year: '2025', dj: 'Mary Yuzovskaya', show: 'MNMT 500, Monument Festival', track: 'Demon Drink', url: 'https://soundcloud.com/monument-podcast/mnmt-500-mary-yuzovskaya-monument-festival-2025' },
  { year: '2024', dj: 'Psyk', show: 'Reclaim Your City 620', track: 'Demon Drink', url: 'https://soundcloud.com/reclaim-your-city/reclaim-your-city-620-psyk' },
  { year: '2024', dj: 'Marcel Fengler', show: 'KHIDI Podcast 135', track: 'Depraved', url: 'https://soundcloud.com/khidi/khidi-podcast-135-marcel-fengler' },
  { year: '2023', dj: 'DJ Nobu', show: 'Essential Mix, BBC Radio 1', track: 'They Were United In Death', url: 'https://soundcloud.com/djnobuessentialmix/dj-nobu-essential-mix-2023-10-28' },
  { year: '2023', dj: 'Rødhåd b2b Rene Wise', show: 'fabric 009, live at fabric', track: 'Revenge', url: 'https://soundcloud.com/fabric/009-rodhad-b2b-rene-wise-recorded-live-from-fabric' },
  { year: '2023', dj: 'Ben Sims', show: 'Run It Red 99', track: 'Mental Breakdown', url: 'https://soundcloud.com/ben-sims/ben-sims-pres-run-it-red-99-april-2023' },
  { year: '2023', dj: 'Laura Van Hal', show: 'Awakenings Spring Festival', track: 'Staring into Space', url: 'https://soundcloud.com/awakenings/awakenings-spring-festival-2023-laura-van-hal' },
  { year: '2023', dj: 'Ritzi Lee', show: 'CLR Podcast 316', track: 'Therapy, Mental Breakdown', url: 'https://soundcloud.com/chris-liebing/clr-podcast-316-ritzi-lee' },
  { year: '2022', dj: 'Richie Hawtin', show: 'WEIRD, Zenith Munich', track: 'Subconscious', url: 'https://soundcloud.com/richiehawtin/richie-hawtin-weird-at-zenith-munich-germany-30122022' },
  { year: '2021', dj: 'Freddy K', show: 'Krzrzrz 101.15', track: 'Tensions', url: 'https://soundcloud.com/freddy_k_berlin/krzrzrz-10115' },
];
