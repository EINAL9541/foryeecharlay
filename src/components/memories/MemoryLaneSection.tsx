import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { anniversaryConfig } from '../../data/anniversaryConfig';
import { PolaroidCard } from './PolaroidCard';
import { PolaroidLightbox } from './PolaroidLightbox';

interface MemoryLaneSectionProps {
  onNextSection: () => void;
}

/**
 * Interactive Polaroid photo wall with lightbox modal inspection.
 */
export function MemoryLaneSection({ onNextSection }: MemoryLaneSectionProps) {
  const { memories } = anniversaryConfig;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeMemory = activeIndex !== null ? memories[activeIndex] ?? null : null;

  const handlePrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + memories.length) % memories.length,
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % memories.length));
  };

  return (
    <section
      id="panel-memories"
      role="tabpanel"
      aria-labelledby="tab-memories"
      className="space-y-8"
    >
      <div className="text-center">
        <span className="inline-block rounded-full border border-paper-border bg-sage-soft px-3.5 py-1 text-xs font-semibold text-sage-dark">
          Snapshots &amp; Little Moments
        </span>
        <h2 className="mt-2 font-hand text-4xl font-bold text-espresso sm:text-5xl">
          Our Memory Lane
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-espresso-muted sm:text-base">
          Tap any Polaroid to read the little story tucked behind it.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-7 min-[440px]:grid-cols-2 lg:grid-cols-3 sm:gap-8">
        {memories.map((memory, index) => (
          <PolaroidCard
            key={memory.id}
            memory={memory}
            onOpen={() => setActiveIndex(index)}
          />
        ))}
      </div>

      <div className="flex justify-center pt-1">
        <button
          type="button"
          onClick={onNextSection}
          className="inline-flex items-center gap-2 rounded-full border border-terracotta bg-peach-soft px-6 py-3 text-sm font-semibold text-espresso shadow-xs transition-all hover:-translate-y-0.5 hover:bg-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
        >
          <span>Open Your Love Letter</span>
          <ArrowRight className="h-4 w-4 text-terracotta-dark" aria-hidden="true" />
        </button>
      </div>

      <AnimatePresence>
        {activeMemory && (
          <PolaroidLightbox
            memory={activeMemory}
            onClose={() => setActiveIndex(null)}
            onPrev={handlePrev}
            onNext={handleNext}
            hasMultiple={memories.length > 1}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
