import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { Check, Plus } from '@phosphor-icons/react';
import Reveal from './Reveal';
import SplitHeading from './SplitHeading';
import { FEATURE_IMAGE } from '../data/site';

const PICK = 'Horse chariots';

// Full-bleed spotlight on the chariot: the frame opens up to the full width as it scrolls into view.
export default function ChariotFeature({ picked, togglePick }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 0.42], [0.86, 1]);
  const radius = useTransform(scrollYProgress, [0, 0.42], [40, 0]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-7%', '7%']);
  const isPicked = picked.includes(PICK);

  return (
    <section ref={ref} data-nav="services" aria-label="Horse chariots and statues" className="pb-24 md:pb-36">
      <motion.div
        className="relative isolate flex min-h-[88dvh] items-end overflow-hidden rounded-card"
        style={reduce ? undefined : { scale, borderRadius: radius }}
      >
        <motion.img
          src={FEATURE_IMAGE}
          alt="Golden chariot with a royal statue under a gold halo, pulled by four white horse figures"
          loading="lazy"
          className="absolute inset-x-0 -top-[8%] -z-20 h-[116%] w-full object-cover object-[38%_18%] md:object-[60%_22%]"
          style={reduce ? undefined : { y: imageY }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/45 to-ink/5" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />

        <div className="mx-auto w-full max-w-page px-4 pb-12 sm:px-8 md:pb-20">
          <SplitHeading
            text="Make an entrance"
            accent="they talk about."
            accentBlock
            className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-7xl"
          />
          <Reveal delay={0.25}>
            <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-bone/80">
              Life-size horse chariots, animal figures and statues for baraats, processions and tableaux.
            </p>
            <button
              type="button"
              onClick={() => togglePick(PICK)}
              aria-pressed={isPicked}
              className={`mt-8 inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition duration-300 ease-out active:scale-[0.98] ${
                isPicked
                  ? 'border-marigold bg-marigold/15 text-marigold'
                  : 'border-white/30 bg-ink/40 text-bone hover:border-white/60'
              }`}
            >
              {isPicked ? <Check size={16} weight="bold" /> : <Plus size={16} weight="bold" />}
              {isPicked ? 'Chariot added to enquiry' : 'Add a chariot to enquiry'}
            </button>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
