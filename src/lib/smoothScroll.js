import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

// One Lenis instance for the page: inertia scrolling plus smooth in-page anchor jumps.
let lenis = null;

export function startSmoothScroll() {
  if (lenis || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  lenis = new Lenis({
    autoRaf: true,
    lerp: 0.085,
    // Anchor targets already respect the 6rem scroll-padding-top in index.css, which clears the floating nav.
    anchors: { duration: 1.4 },
  });
}

export function stopSmoothScroll() {
  lenis?.destroy();
  lenis = null;
}

// Freezes the page behind overlays (mobile menu, photo viewer).
export function lockScroll(locked) {
  if (locked) {
    lenis?.stop();
    document.body.style.overflow = 'hidden';
  } else {
    lenis?.start();
    document.body.style.overflow = '';
  }
}

export function scrollToTop(e) {
  e?.preventDefault();
  if (lenis) lenis.scrollTo(0, { duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: 'smooth' });
}
