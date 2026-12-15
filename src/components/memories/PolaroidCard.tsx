import { motion } from 'framer-motion';
import type { MemoryItem } from '../../data/anniversaryConfig';
import { WashiTape } from '../common/WashiTape';

interface PolaroidCardProps {
  memory: MemoryItem;
  onOpen: (memory: MemoryItem) => void;
}

/**
 * Tilted Polaroid card held up by a strip of pastel washi tape.
 */
export function PolaroidCard({ memory, onOpen }: PolaroidCardProps) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(memory)}
      style={{ rotate: memory.tilt }}
      whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      aria-label={`Open memory: ${memory.caption} (${memory.date})`}
      className="group relative flex w-full flex-col rounded-sm border border-paper-border bg-paper p-3 pb-5 text-left polaroid-shadow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta-dark"
    >
      <WashiTape
        color={memory.tapeColor}
        className="absolute -top-2.5 left-1/2 z-10 -translate-x-1/2 -rotate-2"
      />

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-paper-border/70 bg-peach-soft/50">
        <img
          src={memory.imageUrl}
          alt={memory.caption}
          loading="lazy"
          style={memory.imagePosition ? { objectPosition: memory.imagePosition } : undefined}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_20px_rgba(74,55,40,0.08)]"
        />
      </div>

      <div className="mt-3 px-1">
        <p className="font-hand text-2xl leading-tight font-bold text-espresso">
          {memory.caption}
        </p>
        <div className="mt-1 flex items-center justify-between text-xs font-medium text-espresso-muted">
          <span>{memory.date}</span>
          <span className="text-terracotta-dark opacity-85 transition-opacity group-hover:opacity-100">
            Read note ♡
          </span>
        </div>
      </div>
    </motion.button>
  );
}
