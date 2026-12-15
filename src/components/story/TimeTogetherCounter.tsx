import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { calculateTimeTogether } from '../../utils/timeTogether';

interface TimeTogetherCounterProps {
  startDateISO: string;
}

interface CounterUnit {
  label: string;
  value: number;
  tilt: number;
  accent: string;
}

/**
 * Live animated "Time Together" counter displaying Years, Days, Hours, and Minutes.
 */
export function TimeTogetherCounter({ startDateISO }: TimeTogetherCounterProps) {
  const [elapsed, setElapsed] = useState(() => calculateTimeTogether(startDateISO));

  useEffect(() => {
    setElapsed(calculateTimeTogether(startDateISO));
    const intervalId = window.setInterval(() => {
      setElapsed(calculateTimeTogether(startDateISO));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [startDateISO]);

  const units: CounterUnit[] = [
    { label: elapsed.years === 1 ? 'Year' : 'Years', value: elapsed.years, tilt: -1.5, accent: 'bg-terracotta' },
    { label: elapsed.days === 1 ? 'Day' : 'Days', value: elapsed.days, tilt: 1.2, accent: 'bg-sage' },
    { label: elapsed.hours === 1 ? 'Hour' : 'Hours', value: elapsed.hours, tilt: -1.0, accent: 'bg-peach' },
    { label: elapsed.minutes === 1 ? 'Minute' : 'Minutes', value: elapsed.minutes, tilt: 1.5, accent: 'bg-terracotta/80' },
  ];

  return (
    <div className="mx-auto max-w-2xl">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {units.map((unit) => (
          <motion.div
            key={unit.label}
            style={{ rotate: unit.tilt }}
            whileHover={{ y: -3, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
            className="relative overflow-hidden rounded-2xl border border-paper-border bg-paper px-3 py-4 text-center paper-shadow"
          >
            <span className={`absolute inset-x-0 top-0 h-1.5 ${unit.accent}`} aria-hidden="true" />
            <div className="font-sans text-3xl font-bold tracking-tight text-espresso tabular-nums sm:text-4xl">
              {String(unit.value).padStart(2, '0')}
            </div>
            <div className="mt-1 font-hand text-xl font-semibold text-espresso-muted sm:text-2xl">
              {unit.label}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 text-xs font-medium text-espresso-muted sm:text-sm">
        <motion.span
          animate={{ scale: [1, 1.22, 1] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex text-terracotta-dark"
          aria-hidden="true"
        >
          <Heart className="h-3.5 w-3.5 fill-current" />
        </motion.span>
        <span className="tabular-nums">
          +{String(elapsed.seconds).padStart(2, '0')}s &amp; counting every heartbeat
        </span>
      </div>
    </div>
  );
}
