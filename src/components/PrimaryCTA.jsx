import { ArrowUpRight } from '@phosphor-icons/react';
import Magnetic from './Magnetic';

// The one contact CTA used across the page. Label stays "Check availability" everywhere.
export default function PrimaryCTA({ href = '#contact', onClick, size = 'md', className = 'inline-flex' }) {
  const sizing = size === 'sm' ? 'pl-4 pr-1 py-1 text-sm gap-2' : 'pl-6 pr-1.5 py-1.5 text-[15px] gap-3';
  const dot = size === 'sm' ? 'h-7 w-7' : 'h-9 w-9';

  return (
    <Magnetic className={className}>
      <a
        href={href}
        onClick={onClick}
        className={`group relative inline-flex items-center overflow-hidden rounded-full bg-marigold font-medium text-ink transition duration-300 ease-out active:scale-[0.98] ${sizing}`}
      >
        {/* Light sweep across the button on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[120%] -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[260%]"
        />
        <span className="relative whitespace-nowrap">Check availability</span>
        <span
          className={`relative grid place-items-center rounded-full bg-ink/10 transition-transform duration-300 ease-out group-hover:-translate-y-px group-hover:translate-x-0.5 group-hover:rotate-45 group-hover:scale-105 ${dot}`}
        >
          <ArrowUpRight size={size === 'sm' ? 14 : 16} weight="bold" />
        </span>
      </a>
    </Magnetic>
  );
}
