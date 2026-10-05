import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FlowerLotus } from '@phosphor-icons/react';
import { BRAND } from '../data/site';
import { CURTAIN_OPEN_AT, PLAY_INTRO } from '../lib/intro';
import { lockScroll } from '../lib/smoothScroll';

const SWEEP = [0.76, 0, 0.24, 1];
const EASE = [0.16, 1, 0.3, 1];

// One half of the stage curtain, with a gold fringe along the hem and a gold edge where the halves meet.
function CurtainHalf({ side }) {
  const left = side === 'left';
  return (
    <motion.div
      className={`velvet absolute inset-y-0 w-[51%] ${left ? 'left-0' : 'right-0'}`}
      style={{ transformOrigin: left ? '0% 50%' : '100% 50%' }}
      initial={{ x: '0%', scaleX: 1 }}
      animate={{ x: left ? '-102%' : '102%', scaleX: 0.7 }}
      transition={{ duration: 1.35, delay: CURTAIN_OPEN_AT, ease: SWEEP }}
    >
      {/* Soft fold shading toward the seam */}
      <div
        className={`absolute inset-0 ${
          left ? 'bg-gradient-to-l' : 'bg-gradient-to-r'
        } from-black/50 via-transparent to-transparent`}
      />
      {/* Gold edge along the meeting seam; it fades out behind the brand name in the middle */}
      <div
        className={`absolute inset-y-0 w-[3px] bg-gradient-to-b from-marigold/30 via-marigold/80 to-marigold/30 [mask-image:linear-gradient(to_bottom,#000_0%,#000_30%,transparent_38%,transparent_66%,#000_74%,#000_100%)] ${
          left ? 'right-0' : 'left-0'
        }`}
      />
      {/* Gold fringe on the hem */}
      <div className="absolute inset-x-0 bottom-0 h-5 bg-[repeating-linear-gradient(90deg,rgba(232,162,63,0.85)_0_2px,transparent_2px_6px)] [mask-image:linear-gradient(to_bottom,#000,rgba(0,0,0,0.35))]" />
      <div className="absolute inset-x-0 bottom-5 h-[3px] bg-marigold/80" />
    </motion.div>
  );
}

// Full-screen theatre opening shown before the hero: brand on the closed curtain, then the curtain sweeps open.
export default function CurtainIntro() {
  const [show, setShow] = useState(PLAY_INTRO);

  useEffect(() => {
    if (!show) return;
    // Defer so the smooth-scroll instance (started by the parent) exists before it is paused.
    const lock = setTimeout(() => lockScroll(true), 0);
    const done = setTimeout(() => setShow(false), (CURTAIN_OPEN_AT + 1.9) * 1000);
    return () => {
      clearTimeout(lock);
      clearTimeout(done);
      lockScroll(false);
    };
  }, [show]);

  const letters = [...BRAND.name];

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-overlay cursor-pointer overflow-hidden"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={() => setShow(false)}
        >
          {/* Dark stage behind the curtain, fading as the house lights come up */}
          <motion.div
            className="absolute inset-0 bg-ink"
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.9, delay: CURTAIN_OPEN_AT + 0.25, ease: EASE }}
          />

          <CurtainHalf side="left" />
          <CurtainHalf side="right" />

          {/* Footlight glow along the bottom of the closed curtain */}
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(55%_70%_at_50%_100%,rgba(232,162,63,0.28),transparent)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: CURTAIN_OPEN_AT + 0.6, times: [0, 0.3, 0.75, 1] }}
          />

          {/* Brand moment on the closed curtain */}
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.4, delay: CURTAIN_OPEN_AT - 0.3, ease: EASE }}
          >
            <motion.span
              className="text-marigold"
              initial={{ opacity: 0, scale: 0.5, rotate: -60 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
            >
              <FlowerLotus size={38} weight="light" />
            </motion.span>

            <p className="mt-5 overflow-hidden pb-[0.08em] font-display text-6xl font-bold tracking-[-0.04em] text-bone sm:text-8xl">
              {letters.map((c, i) => (
                <motion.span
                  key={i}
                  className={`inline-block ${i >= BRAND.name.indexOf(' ') ? 'text-marigold' : ''}`}
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.05, ease: EASE }}
                >
                  {c === ' ' ? ' ' : c}
                </motion.span>
              ))}
            </p>

            <motion.span
              className="mt-6 h-px w-40 origin-center bg-gradient-to-r from-transparent via-marigold to-transparent sm:w-56"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
            />
            <motion.p
              className="mt-5 text-sm uppercase tracking-[0.3em] text-bone/70"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.95, ease: EASE }}
            >
              Stages and décor on rent
            </motion.p>
          </motion.div>

          {/* Pelmet (valance) across the top, with a gold braid; lifts last */}
          <motion.div
            className="absolute inset-x-0 top-0"
            initial={{ y: 0 }}
            animate={{ y: '-115%' }}
            transition={{ duration: 0.9, delay: CURTAIN_OPEN_AT + 0.7, ease: SWEEP }}
          >
            <div className="velvet pelmet h-[13vh] min-h-[84px]" />
            <div className="absolute inset-x-0 bottom-[22px] h-[3px] bg-marigold/80" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
