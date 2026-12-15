import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import type { GiftOption } from '../../data/anniversaryConfig';
import { GiftIcon } from './GiftCard';

interface GiftConfirmModalProps {
  gift: GiftOption;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Confirmation modal before locking in the anniversary gift selection.
 */
export function GiftConfirmModal({ gift, onConfirm, onCancel }: GiftConfirmModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onCancel();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onCancel]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
      className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/55 p-4 backdrop-blur-xs"
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="gift-confirm-title"
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 12 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-3xl border border-paper-border bg-paper p-6 text-center sm:p-8 paper-shadow"
      >
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close confirmation dialog"
          className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full border border-paper-border bg-cream text-espresso-muted hover:bg-peach-soft hover:text-espresso"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-peach bg-peach-soft text-terracotta-dark">
          <GiftIcon iconName={gift.iconName} className="h-8 w-8" />
        </div>

        <h3
          id="gift-confirm-title"
          className="font-hand text-3xl leading-snug font-bold text-espresso sm:text-4xl"
        >
          Are you sure you want to lock in {gift.title}? 💝
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-espresso-muted">
          &ldquo;{gift.subtitle}&rdquo;
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row-reverse">
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-terracotta-dark px-5 py-3 text-sm font-semibold text-paper shadow-xs transition-colors hover:bg-[#B86A53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
          >
            <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Yes, Lock It In!</span>
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-full border border-paper-border bg-cream px-4 py-3 text-sm font-semibold text-espresso-muted transition-colors hover:bg-peach-soft hover:text-espresso"
          >
            Wait, Look Again
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
