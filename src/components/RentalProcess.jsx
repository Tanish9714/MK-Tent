import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { CalendarCheck, Hammer, SquaresFour, Truck } from '@phosphor-icons/react';
import Reveal from './Reveal';
import SplitHeading from './SplitHeading';
import { PROCESS_IMAGE } from '../data/site';

const STEPS = [
  {
    icon: SquaresFour,
    title: 'Choose the set',
    body: 'Pick a stage, then add chariots, statues, thrones, brass cutlery or costumes. Tell us the venue and we suggest what fits.',
  },
  {
    icon: CalendarCheck,
    title: 'Hold your dates',
    body: 'Rent for one day or a full festival week. We confirm what is free on your dates and send a day rate.',
  },
  {
    icon: Truck,
    title: 'We deliver and build',
    body: 'Our crew brings everything to the venue, assembles the stage, places the figures and dresses it before guests arrive.',
  },
  {
    icon: Hammer,
    title: 'We dismantle and clear',
    body: 'After your last day we take it all down and clear the site. There is nothing for you to lift or return.',
  },
];

export default function RentalProcess() {
  const listRef = useRef(null);
  const reduce = useReducedMotion();
  // The marigold line fills as the visitor reads down through the steps.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 55%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="process" data-nav="process" className="relative bg-ink-raised">
      {/* Scalloped valance edges, the same motif as the hero pelmet */}
      <div aria-hidden="true" className="scallop-edge absolute inset-x-0 top-0 h-3 bg-ink" />
      <div aria-hidden="true" className="absolute inset-x-0 top-3 h-px bg-gradient-to-r from-transparent via-marigold/35 to-transparent" />
      <div aria-hidden="true" className="scallop-edge absolute inset-x-0 bottom-0 h-3 rotate-180 bg-ink" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-3 h-px bg-gradient-to-r from-transparent via-marigold/35 to-transparent" />
      <div className="mx-auto grid max-w-page gap-14 px-4 py-24 sm:px-8 md:py-36 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <SplitHeading
              text="How day-wise"
              accent="rental works"
              className="text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-6xl"
            />
            <Reveal as="p" delay={0.2} className="mt-6 max-w-[44ch] text-lg leading-relaxed text-mute">
              You pay only for the days you need the set. Transport, setup and dismantling are handled by our own crew.
            </Reveal>
            {/* Photo framed as a jharokha arch, with a second gold arch offset behind it */}
            <Reveal delay={0.1} className="relative mx-auto mt-12 max-w-lg lg:mx-0">
              <span aria-hidden="true" className="absolute -inset-3 rounded-t-full border border-marigold/20" />
              <div className="rounded-t-full rounded-b-card bg-white/[0.03] p-2 ring-1 ring-marigold/30">
                <img
                  src={PROCESS_IMAGE}
                  alt="Rajmahal stage set up by our crew, with gold carved pillars and thrones against rani pink drapes"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-t-full rounded-b-inner object-cover object-[50%_40%]"
                />
              </div>
            </Reveal>
          </div>
        </div>

        <ol ref={listRef} className="relative lg:col-span-7 lg:pt-2">
          {/* Progress rail behind the step icons */}
          <span aria-hidden="true" className="absolute bottom-16 left-7 top-10 w-px -translate-x-1/2 bg-white/10 lg:top-8">
            <motion.span
              className="absolute inset-0 origin-top bg-marigold"
              style={reduce ? undefined : { scaleY: fill }}
            />
          </span>

          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <Reveal as="li" key={title} delay={i * 0.05} className={`relative flex gap-6 py-10 md:gap-8 md:py-12 ${i === 0 ? 'lg:pt-0' : ''}`}>
              <motion.span
                className="relative grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink-raised text-marigold ring-1 ring-marigold/30"
                initial={{ backgroundColor: '#16131a', color: '#e8a23f' }}
                whileInView={
                  reduce ? undefined : { backgroundColor: '#e8a23f', color: '#0e0c10', scale: [1, 1.12, 1] }
                }
                viewport={{ margin: '-45% 0px -45% 0px' }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <Icon size={24} weight="light" />
              </motion.span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight md:text-[2rem]">{title}</h3>
                <p className="mt-3 max-w-[50ch] leading-relaxed text-mute">{body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
