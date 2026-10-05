import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import PrimaryCTA from './PrimaryCTA';
import SplitHeading from './SplitHeading';
import Magnetic from './Magnetic';
import { HERO_IMAGE, HERO_MOBILE_IMAGE } from '../data/site';
import { CURTAIN_OPEN_AT, STAGE_READY_AT } from '../lib/intro';

const EASE = [0.16, 1, 0.3, 1];

export default function HeroSection() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  // Copy waits for the opening curtain (CurtainIntro) to part before it rises in.
  const textDelay = reduce ? 0 : STAGE_READY_AT;
  const lightsUp = reduce ? 0 : CURTAIN_OPEN_AT;

  // Photo drifts slower than the page and the copy fades as the hero scrolls away.
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const rise = (extra = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 32 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay: textDelay + extra, ease: EASE },
  });

  return (
    <section ref={ref} data-nav="" className="relative isolate flex min-h-[100dvh] flex-col justify-center overflow-hidden md:justify-end">
      {/* Full-bleed stage photo: tablet and desktop only. On phones the wide photo would be cut to a blurry sliver. */}
      <motion.div className="absolute inset-0 -z-20 hidden md:block" style={reduce ? undefined : { y: imageY }}>
        <motion.img
          src={HERO_IMAGE}
          alt="Gold carved palace stage with domed turrets and throne seats, set up inside a maroon event tent"
          fetchPriority="high"
          className="h-full w-full object-cover object-[50%_45%]"
          initial={reduce ? false : { scale: 1.16, filter: 'brightness(0.35)' }}
          animate={{ scale: 1, filter: 'brightness(1)' }}
          transition={{ duration: 2.6, delay: lightsUp, ease: EASE }}
        />
      </motion.div>
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-t from-ink via-ink/50 to-ink/30 md:block" />
      <div className="absolute inset-0 -z-10 hidden bg-gradient-to-r from-ink/85 via-ink/30 to-transparent md:block" />
      {/* Phone backdrop: a maroon stage glow behind the arch window */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(90%_55%_at_50%_30%,rgba(150,28,52,0.38),transparent_70%)] md:hidden"
      />

      <motion.div
        className="mx-auto w-full max-w-page px-4 pb-10 pt-24 sm:px-8 md:pb-20 md:pt-32"
        style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        {/* Phone-only stage photo in a jharokha arch window, so the whole stage reads clearly */}
        <motion.div
          className="relative mb-6 md:hidden"
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: lightsUp + 0.2, ease: EASE }}
        >
          <span aria-hidden="true" className="absolute -inset-x-2.5 -top-2.5 bottom-0 rounded-t-full border border-b-0 border-marigold/25" />
          <div className="rounded-t-full rounded-b-card p-1.5 ring-1 ring-marigold/40">
            <div className="overflow-hidden rounded-t-full rounded-b-inner">
            <motion.img
              src={HERO_MOBILE_IMAGE}
              alt="Gold carved palace stage with domed turrets and sun-wheel thrones against rani pink drapes"
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-t-full rounded-b-inner object-cover object-[50%_40%]"
              initial={reduce ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 2.4, delay: lightsUp + 0.2, ease: EASE }}
            />
            </div>
          </div>
        </motion.div>

        <div className="max-w-4xl">
          <SplitHeading
            as="h1"
            onMount
            delay={textDelay}
            text="Royal stages and décor,"
            accent="rented by the day."
            accentBlock
            className="text-[2.35rem] font-semibold leading-[1.04] tracking-[-0.03em] text-bone sm:text-6xl lg:text-7xl"
          />

          <motion.p {...rise(0.35)} className="mt-4 max-w-[48ch] text-base leading-relaxed text-bone/80 md:mt-6 md:text-xl">
            Palace stage sets, horse chariots, statues, thrones, brass cutlery and royal costumes for weddings, festivals
            and every event in between.
          </motion.p>

          <motion.div {...rise(0.45)} className="mt-7 flex flex-wrap items-center gap-3 md:mt-9">
            <PrimaryCTA />
            <Magnetic>
              <a
                href="#stages"
                className="inline-flex items-center rounded-full border border-white/25 bg-ink/40 px-6 py-3.5 text-[15px] font-medium text-bone transition duration-300 ease-out hover:border-white/50 hover:bg-ink/60 active:scale-[0.98]"
              >
                See the stages
              </a>
            </Magnetic>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
