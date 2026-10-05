import { AnimatePresence, motion } from 'motion/react';
import PrimaryCTA from './PrimaryCTA';

// Confirms picks made in the stage and rental sections, and offers a way to the form.
export default function EnquiryBar({ count, hidden }) {
  const show = count > 0 && !hidden;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          className="fixed inset-x-0 bottom-4 z-bar flex justify-center px-4"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
        >
          <div className="flex items-center gap-4 rounded-full border border-white/10 bg-ink-high/95 py-1.5 pl-5 pr-1.5 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl">
            <p className="text-sm text-bone">
              <span className="font-semibold tabular-nums text-marigold">{count}</span> {count === 1 ? 'item' : 'items'} in
              your enquiry
            </p>
            <PrimaryCTA size="sm" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
