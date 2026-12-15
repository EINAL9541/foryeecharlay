import { motion } from 'framer-motion';
import { Heart, Music } from 'lucide-react';
import { WashiTape } from './WashiTape';

interface WelcomeCoverProps {
  yourName: string;
  girlfriendName: string;
  anniversaryLabel: string;
  buttonText: string;
  onEnterWithMusic: () => void;
  onEnterSilently: () => void;
}

/**
 * Mobile-first scrapbook cover modal that unlocks background audio on the user's
 * very first tap (required by iOS Safari & Android Chrome autoplay policies).
 */
export function WelcomeCover({
  yourName,
  girlfriendName,
  anniversaryLabel,
  buttonText,
  onEnterWithMusic,
  onEnterSilently,
}: WelcomeCoverProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex min-h-dvh items-center justify-center bg-scrapbook-grid p-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm rounded-3xl border-2 border-paper-border bg-paper px-6 py-9 text-center paper-shadow"
      >
        <WashiTape color="peach" className="absolute -top-2.5 left-6 -rotate-6" />
        <WashiTape color="sage" className="absolute -top-2.5 right-6 rotate-6" />

        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-terracotta/50 bg-peach-soft text-terracotta-dark">
          <Heart className="h-7 w-7 fill-terracotta text-terracotta-dark" aria-hidden="true" />
        </div>

        <span className="inline-block rounded-full border border-paper-border bg-sage-soft px-3 py-1 text-[11px] font-bold tracking-wider text-sage-dark uppercase">
          {anniversaryLabel} Keepsake
        </span>

        <h1 className="mt-3 font-hand text-4xl leading-tight font-bold text-espresso sm:text-5xl">
          For {girlfriendName}
        </h1>

        <p className="mt-2 text-sm leading-relaxed text-espresso-muted">
          From <strong className="text-espresso">{yourName}</strong> &bull; Turn up your sound ♡
        </p>

        <button
          type="button"
          onClick={onEnterWithMusic}
          className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-terracotta-dark px-6 py-3 text-base font-semibold text-paper shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#B86A53] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
        >
          <Music className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{buttonText}</span>
        </button>

        <button
          type="button"
          onClick={onEnterSilently}
          className="mt-3 inline-flex min-h-[40px] items-center justify-center px-3 text-xs font-semibold text-espresso-muted underline decoration-paper-border underline-offset-4 transition-colors hover:text-espresso"
        >
          Open without music
        </button>
      </motion.div>
    </motion.div>
  );
}
