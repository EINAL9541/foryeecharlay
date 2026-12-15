import { motion } from 'framer-motion';
import { Camera, Check, Headphones } from 'lucide-react';
import type { GiftOption } from '../../data/anniversaryConfig';
import { WashiTape } from '../common/WashiTape';

interface GiftCardProps {
  gift: GiftOption;
  onSelect: (gift: GiftOption) => void;
}

const ACCENT_MAP = {
  rose: {
    tape: 'rose' as const,
    badgeBg: 'bg-[#FBE3E0] text-[#9A4E3B]',
    iconRing: 'bg-[#FBE3E0] text-[#B85F49] border-[#E6A48C]',
    glowHover: 'hover:shadow-[0_14px_32px_-8px_rgba(230,164,140,0.55)]',
  },
  sage: {
    tape: 'sage' as const,
    badgeBg: 'bg-sage-soft text-sage-dark',
    iconRing: 'bg-sage-soft text-sage-dark border-sage',
    glowHover: 'hover:shadow-[0_14px_32px_-8px_rgba(168,191,160,0.55)]',
  },
  peach: {
    tape: 'peach' as const,
    badgeBg: 'bg-peach-soft text-[#9B5A3C]',
    iconRing: 'bg-peach-soft text-[#B46846] border-peach',
    glowHover: 'hover:shadow-[0_14px_32px_-8px_rgba(248,217,196,0.75)]',
  },
};

export function GiftIcon({
  iconName,
  className = 'h-7 w-7',
}: {
  iconName: GiftOption['iconName'];
  className?: string;
}) {
  if (iconName === 'perfume') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
      >
        <rect x="9.5" y="2.5" width="5" height="3.2" rx="1" />
        <path d="M10.5 5.7v2M13.5 5.7v2" />
        <path d="M8.5 7.7h7" />
        <rect x="5.5" y="8.5" width="13" height="12.5" rx="3.5" />
        <rect x="8.5" y="12.2" width="7" height="5" rx="1" />
      </svg>
    );
  }
  if (iconName === 'headphones') return <Headphones className={className} aria-hidden="true" />;
  return <Camera className={className} aria-hidden="true" />;
}

/**
 * Interactive gift card with playful hover tilt, pastel glow, and selection CTA.
 */
export function GiftCard({ gift, onSelect }: GiftCardProps) {
  const styles = ACCENT_MAP[gift.accentColor];

  return (
    <motion.article
      whileHover={{ y: -6, rotate: -0.8 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`relative flex flex-col justify-between rounded-2xl border border-paper-border bg-paper p-5 pt-7 transition-shadow duration-300 paper-shadow ${styles.glowHover}`}
    >
      <WashiTape
        color={styles.tape}
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 rotate-1"
      />

      <div>
        <div className="mb-4 flex items-center justify-between gap-2">
          <span className={`rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${styles.badgeBg}`}>
            {gift.badge}
          </span>
        </div>

        {gift.imageUrl ? (
          <div className="mb-4 aspect-[4/3] overflow-hidden rounded-xl border border-paper-border">
            <img
              src={gift.imageUrl}
              alt={gift.title}
              className="h-full w-full object-cover"
            />
          </div>
        ) : (
          <div
            className={`mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border ${styles.iconRing}`}
          >
            <GiftIcon iconName={gift.iconName} className="h-7 w-7" />
          </div>
        )}

        <h3 className="font-hand text-3xl leading-tight font-bold text-espresso">
          {gift.title}
        </h3>
        <p className="mt-1.5 text-sm font-semibold italic text-terracotta-dark">
          &ldquo;{gift.subtitle}&rdquo;
        </p>

        {gift.description && (
          <p className="mt-3 text-sm leading-relaxed text-espresso-muted">
            {gift.description}
          </p>
        )}

        {gift.highlights && gift.highlights.length > 0 && (
          <ul className="mt-4 space-y-1.5">
            {gift.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs font-medium text-espresso">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sage-dark" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <button
        type="button"
        onClick={() => onSelect(gift)}
        className="mt-6 w-full rounded-full border border-terracotta-dark bg-terracotta-dark px-4 py-2.5 text-sm font-semibold text-paper shadow-xs transition-all hover:bg-[#B86A53] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
      >
        Choose This Gift
      </button>
    </motion.article>
  );
}
