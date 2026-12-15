import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import type { MemoryItem } from '../../data/anniversaryConfig';
import { WashiTape } from '../common/WashiTape';

interface PolaroidLightboxProps {
  memory: MemoryItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
}

/**
 * Cozy modal lightbox displaying the enlarged Polaroid photo, date, and memory note.
 */
export function PolaroidLightbox({
  memory,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
}: PolaroidLightboxProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (event.key === 'ArrowRight' && hasMultiple) onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose, onPrev, onNext, hasMultiple]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/55 p-4 backdrop-blur-xs"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-caption"
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-paper-border bg-paper p-4 pb-6 sm:p-6 polaroid-shadow"
      >
        <WashiTape
          color={memory.tapeColor}
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 -rotate-1"
        />

        <button
          type="button"
          onClick={onClose}
          aria-label="Close memory modal"
          className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-paper-border bg-cream text-espresso transition-colors hover:bg-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mt-2 overflow-hidden rounded-lg border border-paper-border bg-cream/60">
          <img
            src={memory.imageUrl}
            alt={memory.caption}
            className="max-h-[54dvh] w-full object-contain"
          />
        </div>

        <div className="mt-4 space-y-3">
          <h3 id="lightbox-caption" className="font-hand text-3xl font-bold text-espresso">
            {memory.caption}
          </h3>

          <div className="flex flex-wrap gap-2 text-xs font-semibold text-espresso-muted">
            <span className="inline-flex items-center gap-1 rounded-full bg-peach-soft px-3 py-1">
              <Calendar className="h-3.5 w-3.5 text-terracotta-dark" aria-hidden="true" />
              {memory.date}
            </span>
            {memory.location && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sage-soft px-3 py-1">
                <MapPin className="h-3.5 w-3.5 text-sage-dark" aria-hidden="true" />
                {memory.location}
              </span>
            )}
          </div>

          <p className="rounded-xl border border-paper-border bg-cream/75 p-4 text-sm leading-relaxed text-espresso">
            {memory.note}
          </p>
        </div>

        {hasMultiple && (
          <div className="mt-5 flex items-center justify-between border-t border-paper-border/80 pt-3">
            <button
              type="button"
              onClick={onPrev}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-espresso-muted transition-colors hover:bg-peach-soft hover:text-espresso"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </button>
            <button
              type="button"
              onClick={onNext}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-espresso-muted transition-colors hover:bg-peach-soft hover:text-espresso"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
