import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Heart, Lock, Sparkles } from 'lucide-react';
import { anniversaryConfig } from '../../data/anniversaryConfig';
import { WashiTape } from '../common/WashiTape';

interface LoveLetterSectionProps {
  onNextSection: () => void;
}

/**
 * Interactive sealed envelope with wax heart seal that opens to reveal
 * a heartfelt 2nd anniversary letter written on lined notebook paper.
 */
export function LoveLetterSection({ onNextSection }: LoveLetterSectionProps) {
  const { loveLetter } = anniversaryConfig;
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="panel-letter"
      role="tabpanel"
      aria-labelledby="tab-letter"
      className="space-y-8"
    >
      <div className="text-center">
        <span className="inline-block rounded-full border border-paper-border bg-peach-soft px-3.5 py-1 text-xs font-semibold text-terracotta-dark">
          Words From the Heart
        </span>
        <h2 className="mt-2 font-hand text-4xl font-bold text-espresso sm:text-5xl">
          A Letter For You
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-espresso-muted sm:text-base">
          {isOpen ? 'Written with love for Year Two.' : 'Tap the wax seal to open.'}
        </p>
      </div>

      <div className="mx-auto max-w-2xl">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.35 }}
              className="py-4 sm:py-8"
            >
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                aria-label={`${loveLetter.envelopeLabel}. ${loveLetter.sealHint}`}
                className="group relative mx-auto block w-full max-w-md cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta-dark"
              >
                {/* Envelope body */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-[#DECBB8] bg-[#F5E7D7] envelope-shadow transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Subtle inner stitched frame */}
                  <div className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-[#D3B9A1]" />

                  {/* Bottom & Side Fold SVG Lines */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 400 300"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    {/* Bottom flap */}
                    <path
                      d="M0 300 L200 155 L400 300 Z"
                      fill="#EDD9C5"
                      stroke="#D8C0AA"
                      strokeWidth="2"
                    />
                    {/* Left & Right fold accents */}
                    <path d="M0 0 L150 150 L0 300 Z" fill="#F2E1D0" opacity="0.7" />
                    <path d="M400 0 L250 150 L400 300 Z" fill="#F2E1D0" opacity="0.7" />
                    {/* Top flap */}
                    <path
                      d="M0 0 L200 165 L400 0 Z"
                      fill="#F9EFE4"
                      stroke="#D8C0AA"
                      strokeWidth="2.5"
                    />
                  </svg>

                  {/* Handwritten Addressee */}
                  <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-7 sm:py-9">
                    <span className="font-hand text-2xl font-bold text-espresso sm:text-3xl">
                      {loveLetter.envelopeLabel}
                    </span>

                    {/* Wax Heart Seal */}
                    <motion.div
                      animate={{ scale: [1, 1.07, 1] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#B35D47] bg-gradient-to-br from-[#D9846E] to-[#B85F49] text-paper shadow-[0_6px_14px_rgba(140,63,45,0.38),inset_0_2px_4px_rgba(255,255,255,0.35)] transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20"
                    >
                      <Heart className="h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
                    </motion.div>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-paper-border bg-paper/90 px-3.5 py-1 text-xs font-semibold text-espresso-muted shadow-xs">
                      <Sparkles className="h-3.5 w-3.5 text-terracotta-dark" aria-hidden="true" />
                      {loveLetter.sealHint}
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
          ) : (
            <motion.article
              key="open-letter"
              initial={{ opacity: 0, y: 24, rotateX: -10 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ type: 'spring', stiffness: 240, damping: 24 }}
              className="relative rounded-2xl border border-paper-border bg-lined-paper p-6 pt-10 pl-11 shadow-md sm:p-10 sm:pt-12 sm:pl-16 paper-shadow"
            >
              <WashiTape
                color="peach"
                className="absolute -top-2.5 left-8 -rotate-3"
              />
              <WashiTape
                color="sage"
                className="absolute -top-2.5 right-8 rotate-3"
              />

              {/* Notebook binder holes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 bottom-10 left-2.5 flex flex-col justify-between sm:left-4"
              >
                {[0, 1, 2, 3, 4].map((dot) => (
                  <span
                    key={dot}
                    className="h-3.5 w-3.5 rounded-full border border-paper-border bg-cream shadow-[inset_0_1px_2px_rgba(74,55,40,0.14)]"
                  />
                ))}
              </div>

              <div className="mb-4 text-right font-hand text-xl font-semibold text-espresso-muted">
                {loveLetter.date}
              </div>

              <h3 className="mb-4 font-hand text-3xl leading-[32px] font-bold text-espresso sm:text-4xl">
                {loveLetter.salutation}
              </h3>

              <div className="space-y-4 text-[15px] leading-[32px] font-medium text-espresso sm:text-base sm:leading-[32px]">
                {loveLetter.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 space-y-1">
                <p className="font-hand text-2xl leading-[32px] font-semibold text-espresso-muted">
                  {loveLetter.closing}
                </p>
                <p className="font-hand text-4xl leading-[32px] font-bold text-terracotta-dark">
                  {loveLetter.signature}
                </p>
              </div>

              {loveLetter.postscript && (
                <p className="mt-6 rounded-xl border border-dashed border-terracotta/60 bg-peach-soft/60 px-4 py-2.5 font-hand text-xl leading-snug font-semibold text-espresso">
                  {loveLetter.postscript}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-paper-border/80 pt-5">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-espresso-muted transition-colors hover:bg-peach-soft hover:text-espresso"
                >
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  Fold back into envelope
                </button>

                <button
                  type="button"
                  onClick={onNextSection}
                  className="inline-flex items-center gap-2 rounded-full bg-terracotta-dark px-5 py-2.5 text-sm font-semibold text-paper shadow-xs transition-transform hover:-translate-y-0.5 hover:bg-[#B86A53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark"
                >
                  <span>Now, Pick Your Gift</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
