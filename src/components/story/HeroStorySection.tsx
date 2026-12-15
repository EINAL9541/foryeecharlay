import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { anniversaryConfig } from '../../data/anniversaryConfig';
import { calculateTimeTogether } from '../../utils/timeTogether';
import { MemoryBoard } from './MemoryBoard';
import { TimeTogetherCounter } from './TimeTogetherCounter';

interface HeroStorySectionProps {
  onNextSection: () => void;
}

/**
 * Hero "Our Story" scrapbook page with ribbon header, live counter, and Memory Board.
 */
export function HeroStorySection({ onNextSection }: HeroStorySectionProps) {
  const { couple, hero } = anniversaryConfig;
  const { totalDays } = calculateTimeTogether(couple.startDateISO);

  return (
    <section
      id="panel-story"
      role="tabpanel"
      aria-labelledby="tab-story"
      className="space-y-8 sm:space-y-10"
    >
      {/* Ribbon Banner Header */}
      <div className="pt-2 text-center">
        <div className="relative inline-flex items-center justify-center">
          {/* Left ribbon tail */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 44"
            className="-mr-2 hidden h-10 w-8 text-terracotta sm:block"
          >
            <path d="M36 4H4l10 18L4 40h32V4Z" fill="currentColor" opacity="0.85" />
          </svg>

          <motion.div
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 rounded-2xl border-2 border-dashed border-paper/75 bg-peach px-6 py-3 shadow-sm sm:rounded-xl sm:px-10 sm:py-3.5"
          >
            <h1 className="font-hand text-3xl font-bold tracking-wide text-espresso sm:text-5xl">
              {hero.ribbonTitle}
            </h1>
          </motion.div>

          {/* Right ribbon tail */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 44"
            className="-ml-2 hidden h-10 w-8 text-terracotta sm:block"
          >
            <path d="M0 4h32L22 22l10 18H0V4Z" fill="currentColor" opacity="0.85" />
          </svg>
        </div>

        {/* Couple Names Badge */}
        <div className="mt-4 flex items-center justify-center gap-2 text-sm font-semibold text-espresso-muted sm:text-base">
          <span className="rounded-full border border-paper-border bg-peach-soft px-3.5 py-1 text-espresso">
            {couple.yourName}
          </span>
          <Heart className="h-4 w-4 fill-terracotta text-terracotta-dark" aria-hidden="true" />
          <span className="rounded-full border border-paper-border bg-sage-soft px-3.5 py-1 text-espresso">
            {couple.girlfriendName}
          </span>
        </div>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed font-medium text-espresso sm:text-lg">
          {hero.subtitle}
        </p>
        {hero.introNote && (
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-espresso-muted">
            {hero.introNote}
          </p>
        )}
      </div>

      {/* Live Time Together Counter */}
      <div className="space-y-3">
        <h2 className="text-center font-hand text-2xl font-bold text-espresso-muted sm:text-3xl">
          Every moment since we began...
        </h2>
        <TimeTogetherCounter startDateISO={couple.startDateISO} />
      </div>

      {/* Sticky-Note Memory Board */}
      <MemoryBoard
        title={hero.memoryBoardTitle}
        stickyNotes={hero.stickyNotes}
        totalDays={totalDays}
      />

      {/* Cozy Next-Tab Action */}
      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={onNextSection}
          className="inline-flex items-center gap-2 rounded-full border border-terracotta bg-peach-soft px-6 py-3 text-sm font-semibold text-espresso shadow-xs transition-all hover:-translate-y-0.5 hover:bg-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
        >
          <span>Walk Through Memory Lane</span>
          <ArrowRight className="h-4 w-4 text-terracotta-dark" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
