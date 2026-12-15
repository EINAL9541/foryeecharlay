import { motion } from 'framer-motion';
import { Coffee, Heart, Infinity as InfinityIcon, Sparkles } from 'lucide-react';
import type { StickyNoteItem, StickyTone } from '../../data/anniversaryConfig';
import { interpolateTemplate } from '../../utils/timeTogether';
import { WashiTape } from '../common/WashiTape';

interface MemoryBoardProps {
  title: string;
  stickyNotes: StickyNoteItem[];
  totalDays: number;
}

const TONE_STYLES: Record<StickyTone, string> = {
  cream: 'bg-[#FFF6D6] border-[#EAD9A7]',
  peach: 'bg-[#FDE5D4] border-[#ECC4AA]',
  sage: 'bg-[#E6EFE2] border-[#C1D4B9]',
  rose: 'bg-[#FBE3E0] border-[#EAC0BA]',
};

const ICON_MAP = {
  heart: Heart,
  coffee: Coffee,
  sparkles: Sparkles,
  infinity: InfinityIcon,
};

/**
 * Scrapbook Memory Board pinned with sticky notes of relationship stats.
 */
export function MemoryBoard({ title, stickyNotes, totalDays }: MemoryBoardProps) {
  return (
    <div className="relative rounded-3xl border border-paper-border bg-[#F6EDE3]/70 p-5 sm:p-8 paper-shadow">
      <WashiTape
        color="sage"
        className="absolute -top-2.5 left-6 -rotate-6 sm:left-10"
      />
      <WashiTape
        color="peach"
        className="absolute -top-2.5 right-6 rotate-6 sm:right-10"
      />

      <div className="mb-6 text-center">
        <span className="inline-block rounded-full border border-paper-border bg-paper px-4 py-1 text-xs font-semibold tracking-wider text-espresso-muted uppercase">
          Pinned Highlights
        </span>
        <h2 className="mt-2 font-hand text-3xl font-bold text-espresso sm:text-4xl">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-4 min-[460px]:grid-cols-2 lg:grid-cols-4">
        {stickyNotes.map((note) => {
          const Icon = ICON_MAP[note.icon];
          const headline = interpolateTemplate(note.headline, { totalDays });

          return (
            <motion.article
              key={note.id}
              style={{ rotate: note.rotate }}
              whileHover={{ y: -5, rotate: 0, scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`relative flex min-h-[116px] flex-col justify-center rounded-xl border p-4 pt-6 text-center paper-shadow ${TONE_STYLES[note.tone]}`}
            >
              {/* Cute round pushpin dot */}
              <span
                aria-hidden="true"
                className="absolute top-2.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full border border-espresso/20 bg-terracotta-dark shadow-xs"
              />

              <div>
                <div className="mx-auto mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-paper/75 text-terracotta-dark">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="font-hand text-2xl leading-snug font-bold text-espresso">
                  {headline}
                </h3>
              </div>

              {note.subtext && (
                <p className="mt-2 text-xs leading-relaxed font-medium text-espresso-muted sm:text-[13px]">
                  {note.subtext}
                </p>
              )}
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
