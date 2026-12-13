/** DD.MM.YYYY (how dates are written in src/data) → YYYY-MM-DD, which sorts and compares as plain text. */
export const toIsoDate = (date: string) => date.split('.').reverse().join('-');

/** DD.MM.YYYY → "15 January 2027" */
export const toLongDate = (date: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(toIsoDate(date)));

/**
 * The day the site is built, in Berlin (Netlify builds in UTC), as YYYY-MM-DD.
 * Anything decided by date (upcoming vs past, out now vs pre-order) is decided
 * at build time, so the site is rebuilt every night to stay right
 * (.github/workflows/nightly-rebuild.yml).
 */
export const buildDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin' }).format(new Date());
