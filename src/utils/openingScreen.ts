/**
 * Past the opening screen: on the home page, once the release hero has gone
 * up under the sticky header; on a page without one, after half a screen of
 * scrolling. The classes ticker and the player dock both wait for it, so the
 * cover's own links (Pre-order on Bandcamp) are never covered.
 */
const isPastOpeningScreen = () => {
  const hero = document.getElementById('release');
  if (!hero) return window.scrollY > window.innerHeight / 2;
  const headerHeight = document.querySelector('.header')?.getBoundingClientRect().height ?? 0;
  return hero.getBoundingClientRect().bottom <= headerHeight;
};

/** Calls `update` now, then on every scroll and resize, with whether the opening screen is past, until `signal` aborts. */
export const watchPastOpeningScreen = (update: (past: boolean) => void, signal: AbortSignal) => {
  const check = () => update(isPastOpeningScreen());
  check();
  window.addEventListener('scroll', check, { passive: true, signal });
  window.addEventListener('resize', check, { signal });
};
