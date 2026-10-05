import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowsOut, CaretLeft, CaretRight, X } from '@phosphor-icons/react';
import Reveal from './Reveal';
import { lockScroll } from '../lib/smoothScroll';
import SplitHeading from './SplitHeading';
import { GALLERY } from '../data/site';

const EASE = [0.16, 1, 0.3, 1];

export default function HeritageGallery() {
  const [openIndex, setOpenIndex] = useState(null);
  const closeRef = useRef(null);
  const reduce = useReducedMotion();
  const isOpen = openIndex !== null;

  const step = useCallback(
    (dir) => setOpenIndex((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length)),
    [],
  );

  useEffect(() => {
    if (!isOpen) return;
    lockScroll(true);
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpenIndex(null);
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, step]);

  const current = isOpen ? GALLERY[openIndex] : null;

  return (
    <section id="gallery" data-nav="gallery" className="mx-auto max-w-page px-4 pb-16 pt-24 sm:px-8 md:pb-24 md:pt-36">
      <div className="max-w-2xl">
        <SplitHeading
          text="Set up by"
          accent="our crew"
          className="text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-6xl"
        />
        <Reveal as="p" delay={0.2} className="mt-6 max-w-[54ch] text-lg leading-relaxed text-mute">
          Real photos from venues we have dressed. Tap any photo to see it full size.
        </Reveal>
      </div>

      <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {GALLERY.map((photo, i) => (
          // The unclipped figure watches the viewport; a fully clipped element never reports as visible.
          <motion.figure
            key={photo.src + i}
            className="mb-4 break-inside-avoid"
            initial={reduce ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
          >
            {/* Each photo rises into view behind a mask, like a curtain going up */}
            <motion.button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="group relative block w-full overflow-hidden rounded-card ring-1 ring-white/10 transition-shadow duration-500 ease-out hover:ring-white/25"
              aria-label={`View larger: ${photo.caption}`}
              variants={{
                hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
                show: {
                  clipPath: 'inset(0% 0% 0% 0%)',
                  transition: { duration: 1.1, delay: (i % 3) * 0.08, ease: [0.76, 0, 0.24, 1] },
                },
              }}
            >
              <span className="block transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]">
                <motion.img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full"
                  variants={{
                    hidden: { scale: 1.25 },
                    show: { scale: 1, transition: { duration: 1.4, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] } },
                  }}
                />
              </span>
              <span className="absolute inset-0 grid place-items-center bg-ink/0 transition-colors duration-500 group-hover:bg-ink/35">
                <span className="grid h-14 w-14 scale-75 place-items-center rounded-full bg-bone text-ink opacity-0 transition duration-500 ease-out group-hover:scale-100 group-hover:opacity-100">
                  <ArrowsOut size={22} />
                </span>
              </span>
            </motion.button>
            <figcaption className="mt-3 px-1 text-sm text-mute">{photo.caption}</figcaption>
          </motion.figure>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
          {current && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={current.caption}
              className="fixed inset-0 z-overlay flex flex-col bg-ink/95 backdrop-blur-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={() => setOpenIndex(null)}
            >
              <div className="flex items-center justify-between px-4 py-4 sm:px-8">
                <p className="text-sm text-mute">
                  {current.caption}
                  <span className="ml-3 text-mute/70">
                    {openIndex + 1} of {GALLERY.length}
                  </span>
                </p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpenIndex(null)}
                  aria-label="Close"
                  className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-bone transition hover:bg-white/20"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="relative flex flex-1 items-center justify-center px-4 pb-8 sm:px-20">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={current.src}
                    src={current.src}
                    alt={current.alt}
                    onClick={(e) => e.stopPropagation()}
                    className="max-h-[80dvh] max-w-full rounded-inner object-contain"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  />
                </AnimatePresence>

                {[
                  { dir: -1, Icon: CaretLeft, label: 'Previous photo', pos: 'left-2 sm:left-6' },
                  { dir: 1, Icon: CaretRight, label: 'Next photo', pos: 'right-2 sm:right-6' },
                ].map(({ dir, Icon, label, pos }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={(e) => {
                      e.stopPropagation();
                      step(dir);
                    }}
                    className={`absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-ink/70 text-bone ring-1 ring-white/15 transition hover:bg-bone hover:text-ink ${pos}`}
                  >
                    <Icon size={20} />
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
