import { motion, useReducedMotion } from 'framer-motion';

interface DoodleConfig {
  id: string;
  kind: 'heart' | 'flower' | 'star';
  top: string;
  left: string;
  size: number;
  color: string;
  duration: number;
  delay: number;
  rotate: number;
}

const DOODLES: DoodleConfig[] = [
  { id: 'd1', kind: 'heart', top: '9%', left: '5%', size: 22, color: '#E6A48C', duration: 6.5, delay: 0, rotate: -12 },
  { id: 'd2', kind: 'flower', top: '16%', left: '90%', size: 20, color: '#A8BFA0', duration: 5.8, delay: 0.6, rotate: 10 },
  { id: 'd3', kind: 'heart', top: '34%', left: '93%', size: 18, color: '#F8D9C4', duration: 7.2, delay: 1.1, rotate: 14 },
  { id: 'd4', kind: 'star', top: '42%', left: '4%', size: 17, color: '#E6A48C', duration: 6.0, delay: 0.3, rotate: -8 },
  { id: 'd5', kind: 'flower', top: '63%', left: '7%', size: 21, color: '#A8BFA0', duration: 6.8, delay: 1.5, rotate: 15 },
  { id: 'd6', kind: 'heart', top: '72%', left: '91%', size: 20, color: '#E6A48C', duration: 7.4, delay: 0.8, rotate: -14 },
  { id: 'd7', kind: 'star', top: '86%', left: '12%', size: 16, color: '#C97B63', duration: 5.6, delay: 1.8, rotate: 6 },
  { id: 'd8', kind: 'flower', top: '88%', left: '84%', size: 18, color: '#A8BFA0', duration: 6.4, delay: 0.4, rotate: -10 },
];

function DoodleSvg({ kind, size, color }: { kind: DoodleConfig['kind']; size: number; color: string }) {
  if (kind === 'heart') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 20.4S4 14.9 4 9.5C4 6.5 6.4 4.5 9 4.5c1.7 0 3 .9 3 2.2 0-1.3 1.3-2.2 3-2.2 2.6 0 5 2 5 5 0 5.4-8 10.9-8 10.9Z"
          fill={color}
          fillOpacity="0.4"
          stroke={color}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === 'flower') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="7.2" r="2.7" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.4" />
        <circle cx="16.6" cy="10.5" r="2.7" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.4" />
        <circle cx="14.8" cy="15.9" r="2.7" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.4" />
        <circle cx="9.2" cy="15.9" r="2.7" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.4" />
        <circle cx="7.4" cy="10.5" r="2.7" fill={color} fillOpacity="0.35" stroke={color} strokeWidth="1.4" />
        <circle cx="12" cy="12" r="2.1" fill="#FDF8F2" stroke={color} strokeWidth="1.4" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path
        d="M12 3.5 14.3 9l5.7.5-4.3 3.7 1.3 5.6L12 15.8l-5 3 1.3-5.6L4 9.5 9.7 9 12 3.5Z"
        fill={color}
        fillOpacity="0.28"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Subtle hand-drawn hearts, blossoms, and stars floating behind the scrapbook canvas.
 */
export function FloatingDoodles() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {DOODLES.map((item) => (
        <motion.div
          key={item.id}
          style={{ top: item.top, left: item.left }}
          className="absolute opacity-60 sm:opacity-75"
          initial={{ rotate: item.rotate, y: 0 }}
          animate={
            prefersReducedMotion
              ? { rotate: item.rotate, y: 0 }
              : {
                  y: [-5, 6, -5],
                  rotate: [item.rotate - 4, item.rotate + 4, item.rotate - 4],
                }
          }
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: item.duration,
                  delay: item.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        >
          <DoodleSvg kind={item.kind} size={item.size} color={item.color} />
        </motion.div>
      ))}
    </div>
  );
}
