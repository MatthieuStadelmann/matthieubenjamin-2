/**
 * Says whether a build today shows something different from a build yesterday,
 * so the nightly job only spends a Netlify deploy when the site actually
 * changes (.github/workflows/nightly-rebuild.yml). Today is `buildDay`, the
 * same Berlin day the site build uses.
 *
 * The date decides two things (src/utils/dates.ts):
 * - release day: the opening screen turns from "Pre-order" to "Out now";
 * - the day after a gig: the gig moves from "Next" to "Past".
 *
 * It also rebuilds for the CATCH_UP_DAYS after such a day, so a nightly run
 * GitHub skipped or that failed doesn't leave the live site stale.
 *
 * Run: npx tsx scripts/site-changes-today.ts
 * Prints the reasons, and in GitHub Actions writes `rebuild=true|false`.
 */
import { appendFileSync } from 'node:fs';
import { featuredRelease } from '../src/data/site';
import { past, upcoming } from '../src/data/gigs';
import { buildDay, toIsoDate } from '../src/utils/dates';

const CATCH_UP_DAYS = 2;

const addDays = (isoDate: string, days: number) => {
  const day = new Date(`${isoDate}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + days);
  return day.toISOString().slice(0, 10);
};

/** The day changes the site today, or did in the last CATCH_UP_DAYS. */
const changesSiteSince = (isoDate: string) =>
  isoDate <= buildDay && buildDay <= addDays(isoDate, CATCH_UP_DAYS);

const reasons = [
  changesSiteSince(toIsoDate(featuredRelease.date)) && `${featuredRelease.title} is out (${featuredRelease.date})`,
  ...[...upcoming, ...past]
    .filter((gig) => changesSiteSince(addDays(toIsoDate(gig.date), 1)))
    .map((gig) => `${gig.event} (${gig.date}) moves to Past`),
].filter(Boolean);

console.log(`Build day ${buildDay}: ${reasons.length ? reasons.join('; ') : 'nothing changes'}`);

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `rebuild=${reasons.length > 0}\n`);
}
