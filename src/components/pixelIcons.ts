/**
 * The site's pixel-art icons, drawn by PixelArt: one row of text per line of
 * pixels, `#` for a pixel, `.` for none.
 */
export const pixelIcons = {
  /** Bandcamp's logo, its slanted bar (13 × 5): beside a section title (SectionMark). */
  bandcamp: [
    '....#########',
    '...#########.',
    '..#########..',
    '.#########...',
    '#########....',
  ],
  /** SoundCloud's logo, the cloud with its rising bars (14 × 6): beside a section title (SectionMark). */
  soundcloud: [
    '.........###..',
    '.......######.',
    '.....#.#######',
    '...#.#.#######',
    '.#.#.#.#######',
    '.#.#.#.#######',
  ],
  /** Headphones (7 × 7): beside the Mixes title (SectionMark), whose mixes play here, in the player dock. */
  headphones: [
    '..###..',
    '.#...#.',
    '#.....#',
    '#.....#',
    '##...##',
    '##...##',
    '##...##',
  ],
  /** A heart (9 × 8): the Booking button. */
  heart: [
    '.##...##.',
    '####.####',
    '#########',
    '#########',
    '.#######.',
    '..#####..',
    '...###...',
    '....#....',
  ],
  /** A play triangle (6 × 7): the player dock's play button, and the mark after the mix playing (Row). */
  play: [
    '##....',
    '####..',
    '######',
    '######',
    '######',
    '####..',
    '##....',
  ],
  /** Our own smiley (12 × 12): opens each item of the classes ticker. */
  smiley: [
    '....####....',
    '..##....##..',
    '.#........#.',
    '#...#..#...#',
    '#...#..#...#',
    '#...#..#...#',
    '#..........#',
    '#..#....#..#',
    '#...####...#',
    '.#........#.',
    '..##....##..',
    '....####....',
  ],
} satisfies Record<string, string[]>;

export type PixelIcon = keyof typeof pixelIcons;
