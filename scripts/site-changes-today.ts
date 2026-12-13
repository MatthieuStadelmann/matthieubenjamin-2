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
 * Run: npx tsx scripts/site-changes-today.ts
 * Prints the reasons, and in GitHub Actions writes `rebuild=true|false`.
 */
import { appendFileSync } from 'node:fs';
import { featuredRelease } from '../src/data/site';
import { past, upcoming } from '../src/data/gigs';
import { buildDay, toIsoDate } from '../src/utils/dates';

const dayAfter = (isoDate: string) => {
  const day = new Date(`${isoDate}T00:00:00Z`);
  day.setUTCDate(day.getUTCDate() + 1);
  return day.toISOString().slice(0, 10);
};

const reasons = [
  toIsoDate(featuredRelease.date) === buildDay && `${featuredRelease.title} is out today`,
  ...[...upcoming, ...past]
    .filter((gig) => dayAfter(toIsoDate(gig.date)) === buildDay)
    .map((gig) => `${gig.event} (${gig.date}) moves to Past`),
].filter(Boolean);

console.log(`Build day ${buildDay}: ${reasons.length ? reasons.join('; ') : 'nothing changes'}`);

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(process.env.GITHUB_OUTPUT, `rebuild=${reasons.length > 0}\n`);
}
