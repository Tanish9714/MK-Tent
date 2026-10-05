// Decides once, at page load, whether the curtain opening plays.
// It plays on the first visit of a browser session and never for reduced-motion users.
const KEY = 'mk-intro-seen';

function decide() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, '1');
  } catch {
    // Storage blocked: just play it.
  }
  return true;
}

export const PLAY_INTRO = decide();

// Seconds from load until the curtains start to part, and until the stage is fully open.
export const CURTAIN_OPEN_AT = PLAY_INTRO ? 2.1 : 0;
export const STAGE_READY_AT = PLAY_INTRO ? 2.7 : 0.15;
