import type { WashiColor } from '../../data/anniversaryConfig';

interface WashiTapeProps {
  color?: WashiColor;
  className?: string;
}

const colorStyles: Record<WashiColor, string> = {
  peach:
    'bg-[#F8D9C4]/80 border-[#E6B89C]/50 bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,rgba(255,255,255,0.32)_6px,rgba(255,255,255,0.32)_10px)]',
  sage:
    'bg-[#B9CEB2]/80 border-[#92AD89]/50 bg-[radial-gradient(rgba(255,255,255,0.48)_1.2px,transparent_1.2px)] bg-[length:8px_8px]',
  rose:
    'bg-[#EBB6A4]/80 border-[#D29581]/50 bg-[repeating-linear-gradient(-45deg,transparent,transparent_6px,rgba(255,255,255,0.28)_6px,rgba(255,255,255,0.28)_9px)]',
  cream:
    'bg-[#F5E7CE]/85 border-[#DFCCA8]/55 bg-[radial-gradient(rgba(201,123,99,0.22)_1.2px,transparent_1.2px)] bg-[length:9px_9px]',
};

/**
 * Decorative semi-translucent pastel washi tape strip with torn edges.
 */
export function WashiTape({ color = 'peach', className = '' }: WashiTapeProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-5 w-20 border-y shadow-xs backdrop-blur-[1px] washi-edges ${colorStyles[color]} ${className}`}
    />
  );
}
