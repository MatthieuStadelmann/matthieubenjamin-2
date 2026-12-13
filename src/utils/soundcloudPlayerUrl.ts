/**
 * SoundCloud's mini player for a track (the player dock's strip), in its dark
 * version, its controls in the site's pink (--pink in global.css: change both
 * together), starting as soon as it loads: it only ever loads on a visitor's
 * click.
 */
export const soundcloudPlayerUrl = (trackUrl: string) =>
  `https://w.soundcloud.com/player/?url=${encodeURIComponent(trackUrl)}&color=%23c9356f&inverse=true&auto_play=true`;
