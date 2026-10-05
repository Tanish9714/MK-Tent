import { Check, Plus } from '@phosphor-icons/react';
import Reveal from './Reveal';
import SplitHeading from './SplitHeading';
import Ornament from './Ornament';
import { RENTALS } from '../data/site';

// Grid placement per item. Seven items, seven cells, no gaps at any breakpoint.
const LAYOUT = {
  stage: 'sm:col-span-2 lg:col-span-2 lg:row-span-2 min-h-[320px]',
  chariot: 'lg:row-span-2 min-h-[320px]',
  statues: 'min-h-[260px]',
  animals: 'min-h-[260px]',
  thrones: 'min-h-[260px]',
  brass: 'min-h-[260px]',
  dresses: 'lg:col-span-2 min-h-[260px]',
};

// Moves the hover spotlight with the cursor via CSS variables, without re-rendering React.
const trackSpotlight = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
};

function RentalTile({ item, isPicked, onToggle }) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={onToggle}
      onPointerMove={trackSpotlight}
      aria-pressed={isPicked}
      aria-label={`${isPicked ? 'Remove' : 'Add'} ${item.title} ${isPicked ? 'from' : 'to'} enquiry`}
      className={`group relative flex h-full w-full overflow-hidden rounded-card bg-ink-high text-left ring-1 transition duration-500 ease-out active:scale-[0.99] ${
        isPicked ? 'ring-2 ring-marigold' : 'ring-white/10 hover:ring-white/25'
      }`}
    >
      {item.src ? (
        <>
          <span className="absolute inset-0 transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]">
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              className="h-full w-full object-cover"
              style={{
                objectPosition: item.focus,
                transform: item.zoom ? `scale(${item.zoom})` : undefined,
                transformOrigin: item.focus,
              }}
            />
          </span>
          <span className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/35 to-transparent" />
        </>
      ) : (
        <span className="jaali absolute inset-0 flex items-start justify-center pt-10 md:pt-12">
          <span className="relative grid h-24 w-24 place-items-center rounded-full bg-ink/60 text-marigold ring-1 ring-marigold/30 transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[-8deg] group-hover:scale-110">
            <span className="absolute inset-0 rounded-full ring-1 ring-marigold/20 transition duration-700 ease-out group-hover:scale-150 group-hover:opacity-0" />
            <Icon size={46} weight="thin" aria-hidden="true" />
          </span>
        </span>
      )}

      {/* Cursor spotlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(232,162,63,0.16), transparent 45%)',
        }}
      />

      <span
        className={`absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full transition duration-300 ease-out ${
          isPicked
            ? 'bg-marigold text-ink'
            : 'bg-ink/75 text-bone group-hover:rotate-90 group-hover:bg-bone group-hover:text-ink'
        }`}
      >
        {isPicked ? <Check size={18} weight="bold" /> : <Plus size={18} weight="bold" />}
      </span>

      <span className="relative mt-auto block p-6 md:p-7">
        <span className="block font-display text-2xl font-semibold tracking-tight text-bone md:text-[1.7rem]">
          {item.title}
        </span>
        <span className="mt-2 block max-w-[38ch] text-sm leading-relaxed text-bone/75 transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
          {item.line}
        </span>
      </span>
    </button>
  );
}

export default function ServicesBento({ picked, togglePick }) {
  return (
    <section id="services" data-nav="services" className="relative mx-auto max-w-page px-4 pb-24 sm:px-8 md:pb-36">
      <Ornament className="mb-20 md:mb-28" />
      <div
        aria-hidden="true"
        className="jaali-field pointer-events-none absolute right-0 top-10 -z-10 h-[460px] w-[70%] md:w-[48%]"
      />
      <div className="max-w-2xl">
        <SplitHeading
          text="Everything on"
          accent="the rental list"
          className="text-4xl font-semibold leading-[1.04] tracking-[-0.025em] md:text-6xl"
        />
        <Reveal as="p" delay={0.2} className="mt-6 max-w-[54ch] text-lg leading-relaxed text-mute">
          Hire one piece or the whole set, all charged per day. Tap an item to add it to your enquiry.
        </Reveal>
      </div>

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-[300px_300px_300px]">
        {RENTALS.map((item, i) => (
          <Reveal key={item.id} delay={(i % 4) * 0.07} y={40} className={LAYOUT[item.id]}>
            <RentalTile item={item} isPicked={picked.includes(item.title)} onToggle={() => togglePick(item.title)} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
