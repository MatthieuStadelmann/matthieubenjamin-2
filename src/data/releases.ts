import type { Release } from './types';

/** Discography, newest first. Every entry links to Bandcamp (or SoundCloud). */
export const releases: Release[] = [
  // Albums & EPs
  { kind: 'ep', year: '2027', title: 'Between the Devil and the Deep', label: 'Temporal Variation', catalog: 'TVDGTL002', url: 'https://temporalvariation.bandcamp.com/album/between-the-devil-and-the-deep-2' },
  { kind: 'ep', year: '2025', title: 'Sex Drive', label: 'Temporal Variation', catalog: 'TV003 · 12" vinyl', url: 'https://temporalvariation.bandcamp.com/album/sex-drive' },
  { kind: 'ep', year: '2024', title: 'Olympian 55', label: 'Olympian', catalog: 'OLY055', url: 'https://modularz.bandcamp.com/album/olympian-55' },
  { kind: 'ep', year: '2024', title: 'Olympian 47 (split EP w/ Obscur)', label: 'Olympian', catalog: 'OLY047', url: 'https://modularz.bandcamp.com/album/olympian-47-2' },
  { kind: 'ep', year: '2023', title: 'Depraved EP', label: 'Adroit Recordings', catalog: 'ADT020', url: 'https://adroitrecordings.bandcamp.com/album/matthieu-benjamin-depraved' },
  { kind: 'ep', year: '2023', title: 'The Devil Takes You Home', label: 'Illegal Alien Records', catalog: 'IAR335', url: 'https://illegalalienrecords.bandcamp.com/album/the-devil-takes-you-home' },
  { kind: 'ep', year: '2023', title: 'Fear of Change (album)', label: 'Eclectic Digital Codec', catalog: 'Codec 052', url: 'https://eclecticlimited.bandcamp.com/album/fear-of-change-eclectic-digital-codec-052' },
  { kind: 'ep', year: '2023', title: 'Inducted', label: 'Immaterial.Archives', catalog: 'IA020', url: 'https://immaterialarchives.bandcamp.com/album/ia020-inducted' },
  { kind: 'ep', year: '2023', title: 'Mental Breakdown', label: 'Newrhythmic Recs', catalog: '', url: 'https://newrhythmic-records.bandcamp.com/album/mental-breakdown' },
  { kind: 'ep', year: '2023', title: 'Therapy', label: 'ANAØH', catalog: 'ANA096', url: 'https://soundcloud.com/matthieubenjamin/matthieu-benjamin-therapy' },

  // Singles
  { kind: 'single', year: '2026', title: 'Nostalgia', label: 'Self-released', catalog: 'Digital', url: 'https://matthieubenjamin.bandcamp.com/track/nostalgia' },
  { kind: 'single', year: '2025', title: 'District Heat', label: 'Self-released', catalog: 'Digital', url: 'https://matthieubenjamin.bandcamp.com/track/district-heat' },

  // Compilations
  { kind: 'compilation', year: '2026', title: 'WNVA002', label: 'Warum nicht', catalog: 'WNVA002', url: 'https://warumnicht.bandcamp.com/album/wnva002' },
  { kind: 'compilation', year: '2023', title: 'Temporal Variation VA002', label: 'Temporal Variation', catalog: '', url: 'https://temporalvariation.bandcamp.com/album/temporal-variation-va002' },
  { kind: 'compilation', year: '2023', title: 'V/A [ITR003]', label: 'IT Recordings', catalog: 'ITR003', url: 'https://itrecordings.bandcamp.com/album/v-a-itr003' },
  { kind: 'compilation', year: '2022', title: 'Archive 3 Part Two', label: 'Adroit Recordings', catalog: '', url: 'https://adroitrecordings.bandcamp.com/album/archive-3-part-two' },
  { kind: 'compilation', year: '2022', title: 'Temporal Variation VA001', label: 'Temporal Variation', catalog: 'TV001', url: 'https://temporalvariation.bandcamp.com/album/temporal-variation-va001' },
];
