import { motion, useReducedMotion } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1];

const container = (delay) => ({
  hidden: {},
  show: { transition: { staggerChildren: 0.065, delayChildren: delay } },
});
const word = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: 0.95, ease: EASE } },
};

// Headline whose words rise out of a mask one after another, like a curtain line lifting.
// `accent` words render in marigold; `accentBlock` puts them on their own line from `sm` up.
export default function SplitHeading({
  as = 'h2',
  text,
  accent,
  accentBlock = false,
  className = '',
  delay = 0,
  onMount = false,
}) {
  const reduce = useReducedMotion();
  const Static = as;

  if (reduce) {
    return (
      <Static className={className}>
        {text} {accent && <span className={`text-marigold ${accentBlock ? 'sm:block' : ''}`}>{accent}</span>}
      </Static>
    );
  }

  const Tag = motion[as];
  const trigger = onMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, amount: 0.5 } };

  const renderWords = (str, extra = '') =>
    str.split(' ').map((w, i, arr) => (
      <span key={`${w}-${i}`}>
        <span className="-mb-[0.16em] inline-block overflow-hidden pb-[0.16em] align-top">
          <motion.span variants={word} className={`inline-block ${extra}`}>
            {w}
          </motion.span>
        </span>
        {i < arr.length - 1 && ' '}
      </span>
    ));

  return (
    <Tag
      className={className}
      aria-label={accent ? `${text} ${accent}` : text}
      initial="hidden"
      variants={container(delay)}
      {...trigger}
    >
      <span aria-hidden="true">
        {renderWords(text)}
        {accent && (
          <>
            {' '}
            <span className={accentBlock ? 'sm:block' : ''}>{renderWords(accent, 'text-marigold')}</span>
          </>
        )}
      </span>
    </Tag>
  );
}
