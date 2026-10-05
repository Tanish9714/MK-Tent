import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Check, Plus } from '@phosphor-icons/react';
import Reveal from './Reveal';
import SplitHeading from './SplitHeading';
import { STAGES } from '../data/site';

const EASE = [0.16, 1, 0.3, 1];

export default function StageShowcase({ picked, togglePick }) {
  const [stageIndex, setStageIndex] = useState(0);
  const [lookIndex, setLookIndex] = useState(0);
  const reduce = useReducedMotion();

  const stage = STAGES[stageIndex];
  const look = stage.looks[lookIndex];
  const pickLabel = `${stage.name} stage`;
  const isPicked = picked.includes(pickLabel);

  const selectStage = (i) => {
    setStageIndex(i);
    setLookIndex(0);
  };

  return (
    <section id="stages" data-nav="stages" className="mx-auto max-w-page px-4 py-24 sm:px-8 md:py-36">
      <div className="max-w-3xl">
        <Reveal as="p" className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-marigold">
          The stage collection
        </Reveal>
        <SplitHeading
          text="Four stage designs,"
          accent="dressed your way."
          className="text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-6xl"
        />
        <Reveal as="p" delay={0.2} className="mt-6 max-w-[58ch] text-lg leading-relaxed text-mute">
          Every design is delivered, built and taken down by our crew. Pick one, then add thrones, statues and animal
          figures to suit your event.
        </Reveal>
      </div>

      <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-10">
        {/* Stage selector: scrolling pills on mobile, large index on desktop */}
        <div
          role="tablist"
          aria-label="Stage designs"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:col-span-4 lg:row-start-1 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:px-0"
        >
          {STAGES.map((s, i) => {
            const active = i === stageIndex;
            return (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`stage-tab-${s.id}`}
                aria-selected={active}
                aria-controls="stage-panel"
                onClick={() => selectStage(i)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm transition-colors duration-300 ease-out lg:flex lg:items-center lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:border-white/10 lg:bg-transparent lg:px-0 lg:py-5 lg:text-left lg:font-display lg:text-[2.4rem] lg:font-semibold lg:leading-none lg:tracking-[-0.03em] ${
                  active
                    ? 'border-bone bg-bone text-ink lg:text-bone'
                    : 'border-white/15 text-mute hover:text-bone lg:text-bone/40 lg:hover:text-bone/75'
                }`}
              >
                {s.name}
                <span
                  aria-hidden="true"
                  className={`hidden h-2.5 w-2.5 rounded-full bg-marigold transition-opacity duration-300 lg:block ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Photo frame */}
        <div
          id="stage-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${stage.id}`}
          className="relative lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1"
        >
          {/* Hollow stage name sits behind the photo and swaps with the selection */}
          <div aria-hidden="true" className="pointer-events-none absolute -top-[7.75rem] right-0 hidden overflow-hidden pb-6 lg:block">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={stage.id}
                className="outline-type whitespace-nowrap font-display text-[8rem] font-bold leading-none tracking-[-0.04em]"
                initial={reduce ? { opacity: 0 } : { y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={reduce ? { opacity: 0 } : { y: '-60%', opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              >
                {stage.name}
              </motion.p>
            </AnimatePresence>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-16 -z-10 bg-[radial-gradient(closest-side,rgba(232,162,63,0.13),transparent)]"
          />
          <div className="relative rounded-card bg-white/[0.03] p-1.5 ring-1 ring-white/10 sm:p-2">
            <div className="relative aspect-[4/3] overflow-hidden rounded-inner bg-ink-high">
              <AnimatePresence initial={false}>
                <motion.img
                  key={look.src}
                  src={look.src}
                  alt={look.alt}
                  className="absolute inset-0 h-full w-full object-cover"
                  initial={reduce ? { opacity: 0 } : { clipPath: 'inset(0% 0% 0% 100%)', scale: 1.08 }}
                  animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0.4, transition: { duration: 1.1 } }}
                  transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Stage details */}
        <div className="lg:col-span-4 lg:col-start-1 lg:row-start-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={stage.id}
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.45, ease: EASE }}
            >
              <p className="max-w-[44ch] leading-relaxed text-bone/85">{stage.summary}</p>
              <p className="mt-4 text-sm text-mute">
                Works well for <span className="text-bone/90">{stage.suits.toLowerCase()}</span>
              </p>

              {stage.looks.length > 1 && (
                <div className="mt-7">
                  <p className="mb-3 text-sm text-mute">Looks we have done</p>
                  <div className="flex flex-wrap gap-3">
                    {stage.looks.map((l, i) => (
                      <button
                        key={l.label}
                        type="button"
                        onClick={() => setLookIndex(i)}
                        aria-pressed={i === lookIndex}
                        className="group text-left"
                      >
                        <span
                          className={`block h-14 w-20 overflow-hidden rounded-lg ring-2 ring-offset-2 ring-offset-ink transition duration-300 ${
                            i === lookIndex ? 'ring-marigold' : 'ring-transparent group-hover:ring-white/30'
                          }`}
                        >
                          <img src={l.src} alt="" className="h-full w-full object-cover" />
                        </span>
                        <span
                          className={`mt-2 block text-xs ${i === lookIndex ? 'text-bone' : 'text-mute'}`}
                        >
                          {l.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => togglePick(pickLabel)}
                aria-pressed={isPicked}
                className={`mt-8 inline-flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition duration-300 ease-out active:scale-[0.98] ${
                  isPicked
                    ? 'border-marigold bg-marigold/10 text-marigold'
                    : 'border-white/20 text-bone hover:border-white/40'
                }`}
              >
                {isPicked ? <Check size={16} weight="bold" /> : <Plus size={16} weight="bold" />}
                {isPicked ? `${stage.name} added to enquiry` : `Add ${stage.name} to enquiry`}
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
