import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react';
import PrimaryCTA from './PrimaryCTA';
import { BRAND } from '../data/site';
import { lockScroll, scrollToTop } from '../lib/smoothScroll';
import { PLAY_INTRO, STAGE_READY_AT } from '../lib/intro';

const LINKS = [
  { label: 'Stages', id: 'stages' },
  { label: 'Rentals', id: 'services' },
  { label: 'How it works', id: 'process' },
  { label: 'Gallery', id: 'gallery' },
];

const EASE = [0.32, 0.72, 0, 1];

export default function TopNavBar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  // Stays tucked away until the opening curtain has parted.
  const [ready, setReady] = useState(!PLAY_INTRO);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > 40;
    if (next !== isScrolled) setIsScrolled(next);
    // Tuck the nav away while reading down the page; bring it back on any scroll up.
    const hide = y > 400 && y > (scrollY.getPrevious() ?? 0);
    if (hide !== isHidden) setIsHidden(hide);
  });

  useEffect(() => {
    if (ready) return;
    const t = setTimeout(() => setReady(true), (STAGE_READY_AT + 0.4) * 1000);
    return () => clearTimeout(t);
  }, [ready]);

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-nav px-3 pt-3 sm:px-4 sm:pt-4"
      initial={PLAY_INTRO ? { y: '-130%' } : false}
      animate={{ y: !ready || (isHidden && !menuOpen && !reduce) ? '-130%' : '0%' }}
      transition={{ duration: ready ? 0.5 : 0.8, ease: EASE }}
    >
      {/* Mobile menu overlay sits behind the pill so the toggle stays clickable */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 bg-ink/95 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <nav aria-label="Mobile" className="flex h-full flex-col justify-center gap-2 px-6 pt-20">
              {LINKS.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={close}
                  aria-current={activeSection === link.id ? 'true' : undefined}
                  className={`flex items-center gap-4 py-2 font-display text-[2.6rem] font-semibold leading-tight tracking-tight ${
                    activeSection === link.id ? 'text-marigold' : 'text-bone'
                  }`}
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.08 + i * 0.06, ease: EASE }}
                >
                  {link.label}
                  {activeSection === link.id && <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-marigold" />}
                </motion.a>
              ))}
              <motion.div
                className="mt-8"
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.36, ease: EASE }}
              >
                <PrimaryCTA onClick={close} />
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <header
        className={`relative mx-auto flex h-16 max-w-5xl items-center justify-between rounded-full border pl-5 pr-2 transition-colors duration-500 ease-out sm:pl-6 ${
          isScrolled || menuOpen
            ? 'border-white/10 bg-ink/85 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.6)] backdrop-blur-xl'
            : 'border-white/10 bg-ink/35 backdrop-blur-md'
        }`}
      >
        <a
          href="#"
          className="flex items-baseline gap-1.5 font-display text-lg font-semibold tracking-tight"
          onClick={(e) => {
            close();
            scrollToTop(e);
          }}
        >
          <span className="text-bone">{BRAND.name.split(' ')[0]}</span>
          <span className="font-normal text-marigold">{BRAND.name.split(' ').slice(1).join(' ')}</span>
        </a>

        <nav aria-label="Primary" className="isolate hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300 ${
                  isActive ? 'text-bone' : 'text-mute hover:text-bone'
                }`}
              >
                {/* One highlight pill that slides between links as the section changes */}
                {isActive && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-white/10 ring-1 ring-marigold/30"
                    transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <PrimaryCTA
            size="sm"
            className={`hidden rounded-full ring-offset-2 ring-offset-ink transition-shadow duration-300 md:inline-flex ${
              activeSection === 'contact' ? 'ring-2 ring-marigold/70' : ''
            }`}
          />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="relative grid h-12 w-12 place-items-center rounded-full bg-white/5 md:hidden"
          >
            <span
              className={`absolute h-[1.5px] w-5 bg-bone transition-transform duration-500 ease-drawer ${
                menuOpen ? 'rotate-45' : '-translate-y-[4px]'
              }`}
            />
            <span
              className={`absolute h-[1.5px] w-5 bg-bone transition-transform duration-500 ease-drawer ${
                menuOpen ? '-rotate-45' : 'translate-y-[4px]'
              }`}
            />
          </button>
        </div>
      </header>
    </motion.div>
  );
}
