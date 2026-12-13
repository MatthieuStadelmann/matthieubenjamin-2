/**
 * Something the visitor closed (the classes ticker, the player dock) stays
 * closed "until the next visit": for the rest of this browser tab, reloads
 * included, which is how long sessionStorage lasts. A new tab or a later visit
 * shows it again. With storage blocked it's closed for this page only.
 */
export const wasDismissed = (key: string) => {
  try {
    return sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
};

export const rememberDismissed = (key: string) => {
  try {
    sessionStorage.setItem(key, '1');
  } catch {
    // Storage blocked: closed for this page only.
  }
};
