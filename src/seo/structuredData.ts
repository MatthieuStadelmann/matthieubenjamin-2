/**
 * Structured data (schema.org JSON-LD): the facts of the site stated for
 * search engines and AI assistants, built from src/data so nothing is typed twice.
 * Every node is linked by @id, so the releases, events and video all point to
 * the same artist, and the artist points to its profiles elsewhere (sameAs).
 */
import { site, socials, musicPlatformProfiles, featuredRelease, featuredSet } from '../data/site';
import { label } from '../data/label';
import { releases } from '../data/releases';
import { upcoming } from '../data/gigs';
import type { Gig, Release } from '../data/types';
import { toIsoDate } from '../utils/dates';
import { classesIntro, classesQuestions } from '../data/classes';

type Node = Record<string, unknown>;

const idFor = (siteUrl: URL, name: string) => new URL(`#${name}`, siteUrl).href;

/** Every page: the website, the artist and the label. */
export function buildSiteGraph(siteUrl: URL): Node[] {
  const artistId = idFor(siteUrl, 'artist');

  return [
    {
      '@type': 'WebSite',
      '@id': idFor(siteUrl, 'website'),
      url: siteUrl.href,
      name: site.name,
      inLanguage: 'en',
      about: { '@id': artistId },
    },
    {
      // MusicGroup also covers solo artists; Person adds nationality and home.
      '@type': ['Person', 'MusicGroup'],
      '@id': artistId,
      name: site.name,
      url: siteUrl.href,
      description: site.description,
      genre: site.genres,
      jobTitle: ['DJ', 'Music producer'],
      nationality: { '@type': 'Country', name: site.nationality },
      homeLocation: {
        '@type': 'Place',
        address: { '@type': 'PostalAddress', addressLocality: site.basedIn.city, addressCountry: site.basedIn.country },
      },
      email: site.email,
      sameAs: [...socials, ...musicPlatformProfiles].map((p) => p.url),
      // The classes have no page of their own: this tells search engines and AI
      // assistants he teaches, and where to read about it.
      makesOffer: {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Techno production classes',
          description: classesIntro,
          url: idFor(siteUrl, 'classes'),
        },
      },
    },
    {
      '@type': 'Organization',
      '@id': idFor(siteUrl, 'label'),
      name: label.name,
      url: label.url,
      description: label.intro,
      foundingDate: label.founded,
      founder: { '@id': artistId },
    },
  ];
}

/** The one-pager: releases, upcoming gigs, the featured video and the classes' questions. */
export function buildHomeGraph(siteUrl: URL): Node[] {
  const artistId = idFor(siteUrl, 'artist');
  return [
    ...releases.filter((r) => r.kind !== 'compilation').map((r) => buildReleaseNode(r, siteUrl, artistId)),
    ...upcoming.map((g) => buildEventNode(g, artistId)),
    buildVideoNode(),
    buildClassesFaqNode(),
  ];
}

/** The Production classes section's questions, for answers in search results. */
function buildClassesFaqNode(): Node {
  return {
    '@type': 'FAQPage',
    mainEntity: classesQuestions.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

/** Compilations are left out: their artist is "Various", not this one. */
function buildReleaseNode(release: Release, siteUrl: URL, artistId: string): Node {
  const recordLabel =
    release.label === label.name ? { '@id': idFor(siteUrl, 'label') }
    : release.label === 'Self-released' ? undefined
    : { '@type': 'Organization', name: release.label };

  return {
    '@type': 'MusicAlbum',
    // Display hints like "(album)" or "(split EP w/ Obscur)" aren't part of the title.
    name: release.title.replace(/\s*\([^)]*\)$/, ''),
    url: release.url,
    byArtist: { '@id': artistId },
    datePublished: release.url === featuredRelease.url ? toIsoDate(featuredRelease.date) : release.year,
    ...(release.kind === 'single' && { albumReleaseType: 'https://schema.org/SingleRelease' }),
    albumRelease: { '@type': 'MusicRelease', url: release.url, ...(recordLabel && { recordLabel }) },
  };
}

/** Gig city is written "Berlin (DE)". */
function buildEventNode(gig: Gig, artistId: string): Node {
  const [, city = gig.city, country] = gig.city.match(/^(.*) \((\w{2})\)$/) ?? [];
  return {
    '@type': 'MusicEvent',
    name: gig.event,
    startDate: toIsoDate(gig.date),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: gig.venue,
      address: { '@type': 'PostalAddress', addressLocality: city, ...(country && { addressCountry: country }) },
    },
    performer: { '@id': artistId },
    ...(gig.url && { url: gig.url }),
  };
}

function buildVideoNode(): Node {
  const { youtubeId, title, subtitle, uploadDate, duration } = featuredSet;
  return {
    '@type': 'VideoObject',
    name: title,
    description: subtitle,
    thumbnailUrl: `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`,
    uploadDate,
    duration,
    embedUrl: `https://www.youtube.com/embed/${youtubeId}`,
  };
}
