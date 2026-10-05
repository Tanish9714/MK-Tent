import { motion, useReducedMotion } from 'motion/react';
import { FlowerLotus } from '@phosphor-icons/react';

const EASE = [0.16, 1, 0.3, 1];

// Lotus divider between major sections. The gold rules draw outward from the flower as it scrolls in.
export default function Ornament({ className = '' }) {
  const reduce = useReducedMotion();
  const line = (origin) => ({
    initial: reduce ? false : { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true, amount: 0.5 },
    transition: { duration: 1.2, ease: EASE },
    style: { originX: origin },
  });

  return (
    <div aria-hidden="true" className={`flex items-center justify-center gap-5 ${className}`}>
      <motion.span {...line(1)} className="h-px w-20 bg-gradient-to-r from-transparent to-marigold/60 sm:w-32" />
      <motion.span
        className="flex text-marigold"
        initial={reduce ? false : { opacity: 0, rotate: -45, scale: 0.6 }}
        whileInView={{ opacity: 1, rotate: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 1, ease: EASE }}
      >
        <FlowerLotus size={26} weight="light" />
      </motion.span>
      <motion.span {...line(0)} className="h-px w-20 bg-gradient-to-l from-transparent to-marigold/60 sm:w-32" />
    </div>
  );
}
