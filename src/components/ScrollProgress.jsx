import { motion, useScroll, useSpring } from 'motion/react';

// Thin marigold line across the top showing how far down the page the visitor is.
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-bar h-[2px] origin-left bg-marigold"
      style={{ scaleX }}
    />
  );
}
