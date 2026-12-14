# matthieubenjamin.com

[![matthieubenjamin.com, the whole page: opening screen, HÖR set, About, Mixes, Dates, Discography, Supports, Temporal Variation, Production classes and Flyers](.github/screenshot.webp)](https://matthieubenjamin.com)

Artist website of **Matthieu Benjamin** — techno DJ & producer, founder of Temporal Variation.

One static page built with [Astro](https://astro.build) + TypeScript. No framework runtime is shipped to the browser; the only JavaScript is the mobile menu, the click-to-load YouTube player, the docked SoundCloud player, the flyers (masonry and carousel) and the Pause button of the student quotes.

## Getting started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in ./dist
npm run preview   # serve ./dist locally
```

Requires Node 20+.

## Editing content

All content lives in typed data files — no need to touch the components:

| File | What |
|---|---|
| `src/data/site.ts` | Name, email, socials, bio, which release the opening screen shows (`featuredUrl`), featured HÖR set |
| `src/data/gigs.ts` | `upcoming` (shown as "Next" when not empty) and `past` (selected) dates |
| `src/data/releases.ts` | Discography — `kind: 'ep' \| 'single' \| 'compilation'`, every entry links to its Bandcamp page; the release on the opening screen also has its `date` |
| `src/data/support.ts` | Mixes by other DJs featuring your tracks |
| `src/data/mixes.ts` | Your own recordings — `kind: 'club' \| 'podcast'`, each title opens SoundCloud's player docked at the bottom of the screen (`PlayerDock`) |
| `src/data/label.ts` | Temporal Variation intro and the vinyl on its Bandcamp store — photos in `public/images/vinyl/<slug>.webp` and `<slug>-back.webp` (900×900) |
| `src/data/flyers.ts` | Gig flyers, newest first — images in `public/images/flyers/<slug>.webp` and `<slug>-thumb.webp`. A section of the home page, so a playing mix keeps going; the old `/flyers/` address redirects there (`netlify.toml`) |
| `src/data/classes.ts` | Production classes: intro (the smiley's hint, search engines), steps and the quotes shown (`shownInSection`) in the Classes section, near the end of the home page, before Flyers (`/classes/` redirects there) |

Lists render in the order of the arrays.

### After the EP is out

`src/components/ReleaseHero.astro` is the opening screen built from the *Between the Devil and the Deep* cover. Once the release has had its moment, remove `<ReleaseHero />` from `src/pages/index.astro` so the HÖR set leads the page again, or point `featuredUrl` in `site.ts` at the next record's Bandcamp link (its entry in `releases.ts` needs a `date`).

## Structure

```
src/
  components/   Header, ReleaseHero, FeaturedSet, About, Label, Mixes, Dates, Discography, SupportSection, Classes, Flyers, Footer, PlayerDock, Section, ListGroup, Row, SectionMark, PixelArt + pixelIcons.ts (pixel-art icons)
  data/         content (see above), each file with its own types; sections.ts (the menu's anchors)
  utils/        dates, the opening screen, one sound at a time, embedded players, …
  layouts/      Base.astro (meta, OG, fonts)
  pages/        index.astro (the one page), 404.astro, llms.txt.ts
  styles/       global.css (tokens, 12-col grid, lists)
public/
  fonts/        Suisse Int'l Regular, ABC Areal Mono (subset)
  images/       Temporal Variation logo (SVG), OG image
```

Design principles carried over from the original WordPress theme: black background, white 1px rules, one weight of Suisse Int'l at 18px, 15px gutters, a 12-column grid that stacks below 1024px, and every list on the same 2 / 5 / 3 / 2 column split.

## Fonts & licences

The site uses two commercial fonts: Suisse Int'l Regular (Swiss Typefaces) and ABC Areal Mono (Dinamo) — the latter trimmed to capitals, lowercase, space and full stop (opening screen, student names). If you add text in that font, regenerate the subset with fontTools from `ABCArealSuperfamilyVariable.ttf`: `fonttools varLib.instancer <font> MONO=100 wght=400 slnt=0 DRKM=0 -o mono.ttf`, then `pyftsubset mono.ttf --unicodes="U+0020,U+002E,U+0041-005A,U+0061-007A" --flavor=woff2 --layout-features="*"` (add the new characters to `--unicodes`). The font files are not in this repo, which is public: they live in the private repo `matthieubenjamin-fonts`. Before each build, `scripts/fetch-fonts.mjs` (run as `prebuild`) downloads them into `public/fonts/` with `FONTS_TOKEN`, a fine-grained GitHub token that can only read that repo's contents, set on Netlify. On your own machine, keep a copy in `public/fonts/` (ignored by git) and nothing is downloaded. A clone without them still builds, in system fonts. Check that your licences cover web use on this domain.

## Deploying

The output is plain static files, so any static host works. Recommended: **Cloudflare Pages**, **Netlify** or **Vercel** — connect this repo, build command `npm run build`, output directory `dist`, set `FONTS_TOKEN` (see Fonts & licences), then point `matthieubenjamin.com` at it.

## Roadmap

- **V2 — track player.** Add a persistent player (React island via `@astrojs/react`) fed by a `tracks.ts` data file, mounted in the layout with `transition:persist` so playback survives navigation if more pages are added later.
- **HÖR loop.** Drop a short muted loop at `public/video/hor-loop.mp4` and set `loop` in `FeaturedSet.astro`; it becomes the moving thumbnail before the YouTube player loads.
- French version, if needed (Astro i18n routing).
