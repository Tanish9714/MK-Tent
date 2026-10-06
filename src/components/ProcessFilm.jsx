import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Play } from '@phosphor-icons/react';
import Reveal from './Reveal';
import SplitHeading from './SplitHeading';
import { PROCESS_FILM, PROCESS_FILM_POSTER } from '../data/site';

const EASE = [0.16, 1, 0.3, 1];
const STAGES = ['Load', 'Transport', 'Unload', 'Build', 'Event', 'Dismantle', 'Load out', 'Clear'];

// The whole job as one short film. Nothing loads until the visitor presses play.
export default function ProcessFilm() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const reduce = useReducedMotion();
  // True while the film is paused only because it scrolled out of view.
  const pausedOffscreen = useRef(false);

  // Pause when the player leaves the screen; resume when it comes back, unless the visitor paused it.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && !video.paused) {
          pausedOffscreen.current = true;
          video.pause();
        } else if (entry.isIntersecting && pausedOffscreen.current) {
          pausedOffscreen.current = false;
          video.play();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const start = () => {
    setPlaying(true);
    videoRef.current?.play();
  };

  return (
    <section data-nav="process" aria-label="Film: a full job from truck to stage" className="mx-auto max-w-page px-4 pt-24 sm:px-8 md:pt-36">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.2em] text-marigold">A full job in 30 seconds</p>
          <SplitHeading
            text="From our truck"
            accent="to your stage, and back"
            accentBlock
            className="text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-6xl"
          />
        </div>
        <Reveal as="p" delay={0.2} className="max-w-[44ch] text-lg leading-relaxed text-mute lg:col-span-5 lg:justify-self-end">
          Watch the crew load the truck, build the stage before guests arrive, then take it all down and sweep the
          ground clean.
        </Reveal>
      </div>

      <Reveal delay={0.1} y={40} className="relative mt-12 md:mt-16">
        <span aria-hidden="true" className="absolute -inset-3 rounded-[28px] border border-marigold/20" />
        <div className="relative overflow-hidden rounded-card bg-ink-high p-1.5 ring-1 ring-marigold/30">
          <div className="relative aspect-video overflow-hidden rounded-inner bg-ink">
            <video
              ref={videoRef}
              src={PROCESS_FILM}
              poster={PROCESS_FILM_POSTER}
              preload="none"
              playsInline
              controls={playing}
              onEnded={() => setPlaying(false)}
              className="h-full w-full object-cover"
              aria-label="Short film of our crew loading the truck, building a palace stage, the event, then dismantling and clearing the site"
            />

            {!playing && (
              <button
                type="button"
                onClick={start}
                className="group absolute inset-0 flex items-center justify-center bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
                aria-label="Play the film, 31 seconds"
              >
                <span className="relative grid h-20 w-20 place-items-center md:h-24 md:w-24">
                  {!reduce && (
                    <motion.span
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-marigold/40"
                      animate={{ scale: [1, 1.45], opacity: [0.6, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: EASE }}
                    />
                  )}
                  <span className="relative grid h-full w-full place-items-center rounded-full bg-marigold text-ink shadow-[0_20px_50px_-12px_rgba(232,162,63,0.6)] transition duration-300 ease-out group-hover:scale-105 group-active:scale-95">
                    <Play size={34} weight="fill" className="translate-x-0.5" />
                  </span>
                </span>
                <span className="absolute bottom-5 left-5 rounded-full bg-ink/75 px-4 py-2 text-sm text-bone backdrop-blur md:bottom-7 md:left-7">
                  Watch the full job <span className="text-mute">· 0:31</span>
                </span>
              </button>
            )}
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.15} className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-mute">
        {STAGES.map((s, i) => (
          <span key={s} className="inline-flex items-center gap-3">
            <span className="inline-flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-marigold/15 text-[11px] font-semibold tabular-nums text-marigold">
                {i + 1}
              </span>
              <span className="text-bone/85">{s}</span>
            </span>
            {i < STAGES.length - 1 && <span aria-hidden="true" className="hidden h-px w-5 bg-marigold/30 sm:block" />}
          </span>
        ))}
      </Reveal>
      <p className="mt-4 text-sm text-mute/80">Illustrated walkthrough. The finished stage and the event are real photos.</p>
    </section>
  );
}
