/**
 * /llms.txt: who Matthieu is and where things are, in plain Markdown, for AI
 * assistants (llmstxt.org). Built from the same data as the pages, so it never
 * says something the site doesn't.
 */
import type { APIRoute } from 'astro';
import { bio, featuredRelease, isFeaturedReleaseOut, musicPlatformProfiles, site, socials } from '../data/site';
import { upcoming } from '../data/gigs';
import { classesIntro } from '../data/classes';
import { flyers } from '../data/flyers';
import { label } from '../data/label';
import { toLongDate } from '../utils/dates';

export const GET: APIRoute = ({ site: siteUrl }) => {
  const page = (path: string) => new URL(path, siteUrl).href;
  const firstFlyerYear = flyers[flyers.length - 1].date.slice(-4);

  const lines = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    ...bio.flatMap((paragraph) => [paragraph, '']),
    '## Pages',
    '',
    `- [Home](${page('/')}): the bio, ${featuredRelease.title}, the HÖR set, gigs, mixes, discography and the ${label.name} label`,
    `- [Production classes](${page('/classes/')}): ${classesIntro}`,
    `- [Flyers](${page('/flyers/')}): flyers from his gigs since ${firstFlyerYear}`,
    '',
    `## ${isFeaturedReleaseOut ? 'Latest release' : 'Next release'}`,
    '',
    `- [${featuredRelease.title}](${featuredRelease.url}), ${featuredRelease.label}, ${toLongDate(featuredRelease.date)}`,
    '',
    ...(upcoming.length > 0
      ? ['## Next gigs', '', ...upcoming.map((g) => `- ${toLongDate(g.date)}: ${g.event}, ${g.venue}, ${g.city}`), '']
      : []),
    '## Listen and follow',
    '',
    ...[...socials, ...musicPlatformProfiles].map((p) => `- [${p.label}](${p.url})`),
    '',
    '## Contact',
    '',
    `- Bookings and production classes: ${site.email}`,
    '',
  ];

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
