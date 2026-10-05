import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowUp, EnvelopeSimple, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react';
import PrimaryCTA from './PrimaryCTA';
import { BRAND } from '../data/site';
import { scrollToTop } from '../lib/smoothScroll';

const LINKS = [
  { label: 'Stages', href: '#stages' },
  { label: 'Rentals', href: '#services' },
  { label: 'How it works', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const CLIP = 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)';

// One letter of the giant wordmark. It rises out of its mask as the footer is uncovered.
function RisingLetter({ char, index, progress, accent, reduce }) {
  const start = 0.4 + index * 0.06;
  const y = useTransform(progress, [start, Math.min(1, start + 0.32)], ['105%', '0%']);
  const rotate = useTransform(progress, [start, Math.min(1, start + 0.32)], [8, 0]);

  if (char === ' ') return <span className="inline-block w-[0.22em]" />;

  return (
    <motion.span
      className={`inline-block bg-gradient-to-b bg-clip-text text-transparent ${
        accent ? 'from-marigold via-marigold/70 to-marigold/10' : 'from-bone via-bone/60 to-bone/5'
      }`}
      style={reduce ? undefined : { y, rotate, transformOrigin: '0% 100%' }}
    >
      {char}
    </motion.span>
  );
}

function FooterContent({ progress, reduce }) {
  const [first, ...rest] = BRAND.name.split(' ');
  const second = rest.join(' ');
  // Footer contents drift up into place while the page above lifts away.
  const contentY = useTransform(progress, [0, 1], ['-28%', '0%']);
  const letters = [...first].map((c) => [c, false]).concat([[' ', false]], [...second].map((c) => [c, true]));

  const contact = [
    { Icon: Phone, value: BRAND.phoneDisplay, href: BRAND.phoneHref },
    { Icon: WhatsappLogo, value: 'Chat on WhatsApp', href: `https://wa.me/${BRAND.whatsappNumber}` },
    { Icon: EnvelopeSimple, value: BRAND.email, href: `mailto:${BRAND.email}` },
    { Icon: MapPin, value: BRAND.city },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#130d12]">
      {/* Velvet pleats and a warm footlight glow rising behind the wordmark */}
      <div aria-hidden="true" className="velvet absolute inset-0 -z-10 opacity-30" />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-3/4 bg-[radial-gradient(60%_85%_at_50%_100%,rgba(232,162,63,0.24),transparent)]"
      />

      <motion.div
        className="mx-auto max-w-page px-4 pt-14 sm:px-8 md:pt-20"
        style={reduce ? undefined : { y: contentY }}
      >
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] md:text-5xl">
              Planning an event? <span className="block text-marigold">Let us set the stage.</span>
            </p>
            <PrimaryCTA className="mt-7 inline-flex" />
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-7">
            <p className="mb-4 text-sm text-mute">Explore</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="group relative inline-flex items-center text-bone/85 transition-colors hover:text-marigold">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-1/2 h-px w-3 origin-left scale-x-0 bg-marigold transition-transform duration-300 ease-out group-hover:scale-x-100"
                    />
                    <span className="transition-transform duration-300 ease-out group-hover:translate-x-5">{l.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <address className="not-italic md:col-span-3">
            <p className="mb-4 text-sm text-mute">Contact</p>
            <ul className="space-y-2.5">
              {contact.map(({ Icon, value, href }) => (
                <li key={value}>
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-flex items-center gap-3 break-all text-bone/85 transition-colors hover:text-marigold"
                    >
                      <Icon size={17} weight="light" className="shrink-0 text-marigold" />
                      {value}
                    </a>
                  ) : (
                    <span className="inline-flex items-start gap-3 text-bone/70">
                      <Icon size={17} weight="light" className="mt-0.5 shrink-0 text-marigold" />
                      {value}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </address>
        </div>

        {/* Giant wordmark: each letter rises from behind the footlights */}
        <p
          aria-label={BRAND.name}
          className="mt-10 select-none overflow-hidden whitespace-nowrap pb-[0.04em] text-center font-display text-[23vw] font-bold leading-[0.82] tracking-[-0.05em] md:mt-12 lg:text-[16.5rem]"
        >
          <span aria-hidden="true">
            {letters.map(([char, accent], i) => (
              <RisingLetter key={i} char={char} index={i} accent={accent} progress={progress} reduce={reduce} />
            ))}
          </span>
        </p>

        <div className="flex flex-col-reverse items-start justify-between gap-4 border-t border-white/10 py-6 text-sm text-mute sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <a href="#" onClick={scrollToTop} className="group inline-flex items-center gap-2 transition-colors hover:text-bone">
            Back to top
            <ArrowUp size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}

// Curtain-reveal footer: the page scrolls up and away to uncover a footer pinned underneath it.
// Falls back to a normal footer when the footer is taller than the screen.
export default function Footer() {
  const wrapRef = useRef(null);
  const contentRef = useRef(null);
  const [height, setHeight] = useState(0);
  const [pinned, setPinned] = useState(true);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start end', 'end end'] });

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const measure = () => {
      const h = el.offsetHeight;
      setHeight(h);
      setPinned(h < window.innerHeight - 24);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const content = (
    <div ref={contentRef}>
      <FooterContent progress={scrollYProgress} reduce={reduce} />
    </div>
  );

  if (!pinned) return <div ref={wrapRef}>{content}</div>;

  return (
    <div ref={wrapRef} className="relative" style={{ height, clipPath: CLIP }}>
      {/* Scalloped hem of the lifting curtain */}
      <div aria-hidden="true" className="scallop-edge absolute inset-x-0 top-0 z-10 h-3 bg-ink" />
      <div className="relative" style={{ top: '-100vh', height: `calc(100vh + ${height}px)` }}>
        <div className="sticky" style={{ top: `calc(100vh - ${height}px)` }}>
          {content}
        </div>
      </div>
    </div>
  );
}
