import { FlowerLotus } from '@phosphor-icons/react';
import { OCCASIONS } from '../data/site';

// Breadth signal: we are not only a wedding decorator.
export default function OccasionsMarquee() {
  return (
    <section aria-label="Occasions we set up for" className="velvet relative border-y border-marigold/25">
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/30 to-ink/60" />
      <div className="relative flex items-center">
        <p className="hidden shrink-0 border-r border-marigold/25 px-8 py-7 text-sm text-bone/70 md:block">Booked for</p>
        <div className="relative flex-1 overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee-track flex w-max">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
                {OCCASIONS.map((occasion) => (
                  <li
                    key={occasion}
                    className="flex items-center gap-10 whitespace-nowrap pr-10 font-display text-2xl font-medium tracking-tight text-bone/85 md:text-3xl"
                  >
                    {occasion}
                    <FlowerLotus size={22} weight="light" className="text-marigold" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
