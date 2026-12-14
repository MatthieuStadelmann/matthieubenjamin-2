/**
 * Puts the two licensed fonts into public/fonts/ before a build (npm runs this
 * as `prebuild`). They can't live in this repo, which is public: they come
 * from the private repo matthieubenjamin-fonts, read with a fine-grained token
 * that can only read that repo's contents, stored on Netlify as FONTS_TOKEN.
 *
 * - Files already there (your own machine): nothing to do.
 * - FONTS_TOKEN set: downloads them, and stops the build if that fails.
 * - On Netlify without the token: stops the build, so the live site never
 *   ships without its fonts.
 * - Anywhere else (a clone, a fork): builds anyway; the text falls back to
 *   Helvetica and the system monospace (see --font in global.css).
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';

const REPO = 'MatthieuStadelmann/matthieubenjamin-fonts';
const DIR = 'public/fonts';
const FONTS = ['SuisseIntl-Regular-WebM.woff2', 'ABCArealMono-Regular-subset.woff2'];

const missing = FONTS.filter((name) => !existsSync(`${DIR}/${name}`));
const token = process.env.FONTS_TOKEN;

if (missing.length === 0) {
  console.log('Fonts: already in public/fonts.');
} else if (token) {
  await mkdir(DIR, { recursive: true });
  for (const name of missing) {
    const response = await fetch(`https://api.github.com/repos/${REPO}/contents/${name}`, {
      headers: {
        Accept: 'application/vnd.github.raw',
        Authorization: `Bearer ${token}`,
        'X-GitHub-Api-Version': '2022-11-28',
      },
    });
    if (!response.ok) {
      console.error(`Fonts: ${name} could not be downloaded from ${REPO} (HTTP ${response.status}). Check FONTS_TOKEN.`);
      process.exit(1);
    }
    await writeFile(`${DIR}/${name}`, Buffer.from(await response.arrayBuffer()));
    console.log(`Fonts: downloaded ${name}.`);
  }
} else if (process.env.NETLIFY === 'true') {
  console.error(`Fonts: FONTS_TOKEN is not set on Netlify, so ${missing.join(' and ')} can't be downloaded.`);
  process.exit(1);
} else {
  console.warn(`Fonts: ${missing.join(' and ')} missing; the site falls back to system fonts. They're licensed, so they're not in this repo.`);
}
