import { motion } from 'framer-motion';
import { Music, Pause, Play } from 'lucide-react';

interface MusicPlayerProps {
  songTitle: string;
  isPlaying: boolean;
  onToggle: () => void;
}

/**
 * Floating bottom-right music toggle pill with animated equalizer bars
 * and mobile safe-area inset spacing.
 */
export function MusicPlayer({ songTitle, isPlaying, onToggle }: MusicPlayerProps) {
  return (
    <div className="fixed right-3 bottom-[calc(0.85rem+env(safe-area-inset-bottom))] z-40 sm:right-5 sm:bottom-5">
      <motion.button
        type="button"
        onClick={onToggle}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? `Pause ${songTitle}` : `Play ${songTitle}`}
        className={`flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta-dark sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm ${
          isPlaying
            ? 'border-terracotta bg-terracotta-dark text-paper'
            : 'border-paper-border bg-paper/95 text-espresso hover:bg-peach-soft'
        }`}
      >
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full ${
            isPlaying ? 'bg-paper/20 text-paper' : 'bg-peach text-espresso'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" aria-hidden="true" />
          )}
        </span>

        {isPlaying ? (
          <span className="flex items-center gap-2">
            <span className="flex h-3.5 items-end gap-0.5" aria-hidden="true">
              {[0.4, 0.9, 0.6, 1].map((scale, idx) => (
                <motion.span
                  key={idx}
                  className="w-0.5 rounded-full bg-paper"
                  animate={{ height: ['25%', `${scale * 100}%`, '35%'] }}
                  transition={{
                    duration: 0.7 + idx * 0.12,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              ))}
            </span>
            <span className="max-w-[125px] truncate sm:max-w-[170px]">{songTitle}</span>
          </span>
        ) : (
          <span className="flex items-center gap-1.5">
            <span>Play Our Song</span>
            <Music className="h-3.5 w-3.5 text-terracotta-dark" aria-hidden="true" />
          </span>
        )}
      </motion.button>
    </div>
  );
}
