import React from 'react';
import { ChevronLeft, ChevronRight, Heart, Sparkles, Star } from 'lucide-react';

/** Metallic spiral binding running vertically down the center of a 2-page notebook spread */
export const SpiralBinding: React.FC<{ rings?: number }> = ({ rings = 11 }) => {
  return (
    <div
      className="pointer-events-none absolute top-5 bottom-5 left-1/2 -translate-x-1/2 z-30 flex flex-col justify-between items-center w-14"
      aria-hidden="true"
    >
      {Array.from({ length: rings }).map((_, idx) => (
        <div key={idx} className="relative w-full h-7 flex items-center justify-center">
          {/* Left hole */}
          <span className="absolute left-0.5 w-3.5 h-3.5 rounded-full bg-[#4A3024] shadow-inner ring-1 ring-[#C9B39B]" />
          {/* Right hole */}
          <span className="absolute right-0.5 w-3.5 h-3.5 rounded-full bg-[#4A3024] shadow-inner ring-1 ring-[#C9B39B]" />
          {/* Double wire ring */}
          <svg viewBox="0 0 60 22" className="relative z-10 w-14 h-6 drop-shadow-[0_2px_2px_rgba(40,20,10,0.45)]">
            <defs>
              <linearGradient id={`coil-${idx}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6D5446" />
                <stop offset="35%" stopColor="#E6D8C8" />
                <stop offset="60%" stopColor="#B89F8D" />
                <stop offset="100%" stopColor="#523B2F" />
              </linearGradient>
            </defs>
            <path
              d="M9 11 C9 3, 51 3, 51 11 C51 14, 48 16, 45 15"
              fill="none"
              stroke={`url(#coil-${idx})`}
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M12 10 C12 5, 48 5, 48 10"
              fill="none"
              stroke="#FFF8EE"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

/** Embossed scalloped maroon wax seal */
export const WaxSeal: React.FC<{
  size?: number;
  label?: string;
  className?: string;
  variant?: 'heart' | 'star' | 'text';
}> = ({ size = 56, label = '27', className = '', variant = 'heart' }) => {
  return (
    <div
      className={`select-none inline-flex items-center justify-center relative ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_4px_6px_rgba(58,15,24,0.38)]">
        <defs>
          <radialGradient id="waxGrad" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#A62E43" />
            <stop offset="55%" stopColor="#7A1F2E" />
            <stop offset="100%" stopColor="#50121D" />
          </radialGradient>
        </defs>
        {/* Organic scalloped wax blob */}
        <path
          d="M40 4 C46 2 52 7 58 8 C65 9 69 16 72 22 C76 28 77 35 76 42 C75 49 74 56 69 62 C64 68 57 73 49 74 C41 76 34 78 27 74 C20 71 13 67 9 60 C5 53 4 45 5 37 C6 30 6 22 12 16 C18 10 25 7 32 5 C35 4 38 4 40 4 Z"
          fill="url(#waxGrad)"
        />
        <circle cx="40" cy="40" r="24" fill="none" stroke="#9F3B4E" strokeWidth="2.2" />
        <circle cx="40" cy="40" r="21" fill="none" stroke="#470F19" strokeWidth="1" opacity="0.6" />
        {variant === 'heart' && (
          <path
            d="M40 50 C29 42 27 33 33 29 C36.5 27 39 30 40 32.5 C41 30 43.5 27 47 29 C53 33 51 42 40 50 Z"
            fill="#F4DCE2"
            opacity="0.9"
          />
        )}
        {variant === 'star' && (
          <path
            d="M40 26 L43.5 35.5 L53 36 L45.5 42 L48 51.5 L40 46 L32 51.5 L34.5 42 L27 36 L36.5 35.5 Z"
            fill="#F4DCE2"
            opacity="0.92"
          />
        )}
        {variant === 'text' && (
          <text
            x="40"
            y="46"
            textAnchor="middle"
            fontFamily="Playfair Display, Georgia, serif"
            fontWeight="700"
            fontSize="19"
            fill="#F8E2E7"
          >
            {label}
          </text>
        )}
      </svg>
    </div>
  );
};

/** Pastel washi tape strip */
export const WashiTape: React.FC<{
  color?: 'pink' | 'kraft' | 'maroon' | 'dot';
  className?: string;
}> = ({ color = 'pink', className = '' }) => {
  const styles: Record<string, string> = {
    pink: 'bg-[#F2B8C6]/75 border-y border-[#E39BAE]/40',
    kraft: 'bg-[#D9BA94]/78 border-y border-[#B9966D]/45',
    maroon: 'bg-[#8F3143]/65 border-y border-[#6E1D2A]/35',
    dot: 'bg-[#F9DCE3]/85 border-y border-[#E6A9B9]/45 [background-image:radial-gradient(#B84A63_1.1px,transparent_1.1px)] [background-size:9px_9px]',
  };
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block h-5 w-24 shadow-[0_1px_3px_rgba(60,30,20,0.18)] backdrop-blur-[1px] washi-edge ${styles[color]} ${className}`}
    />
  );
};

/** Vintage scalloped eyelet lace border SVG frame for Screen 6 */
export const LaceBorderFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative w-full h-full p-7 flex items-center justify-center">
      {/* Outer scalloped lace layer */}
      <svg
        className="pointer-events-none absolute inset-3 w-[calc(100%-24px)] h-[calc(100%-24px)]"
        viewBox="0 0 1232 672"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="laceEdgeTop" width="44" height="28" patternUnits="userSpaceOnUse">
            <circle cx="22" cy="14" r="14" fill="#FFFBF3" stroke="#E4CEBA" strokeWidth="1.2" />
            <circle cx="22" cy="14" r="4.2" fill="#F2D7DF" />
            <circle cx="10" cy="18" r="1.8" fill="#E6C9B8" />
            <circle cx="34" cy="18" r="1.8" fill="#E6C9B8" />
          </pattern>
        </defs>
        {/* Soft scalloped border rectangles */}
        <rect
          x="10"
          y="10"
          width="1212"
          height="652"
          rx="28"
          fill="#FFFDF8"
          stroke="#E5CFC1"
          strokeWidth="12"
          strokeDasharray="18 8"
        />
        <rect
          x="22"
          y="22"
          width="1188"
          height="628"
          rx="22"
          fill="#FBF4E6"
          stroke="#D9B7C0"
          strokeWidth="2.5"
          strokeDasharray="6 6"
        />
        <rect
          x="36"
          y="36"
          width="1160"
          height="600"
          rx="16"
          fill="none"
          stroke="#7A1F2E"
          strokeWidth="1"
          opacity="0.28"
        />
      </svg>

      {/* Delicate corner bow / eyelet medallions */}
      {['top-5 left-5', 'top-5 right-5', 'bottom-5 left-5', 'bottom-5 right-5'].map((pos, i) => (
        <div
          key={i}
          aria-hidden="true"
          className={`pointer-events-none absolute ${pos} w-11 h-11 rounded-full bg-[#FFFDF8] border-2 border-dashed border-[#DFB5C0] shadow-sm flex items-center justify-center`}
        >
          <span className="w-5 h-5 rounded-full bg-[#F9DCE3] flex items-center justify-center">
            <Heart className="w-2.5 h-2.5 text-[#7A1F2E] fill-[#7A1F2E]" />
          </span>
        </div>
      ))}

      <div className="relative z-10 w-full h-full flex items-center justify-center px-10 py-6">
        {children}
      </div>
    </div>
  );
};

/** Ambient floating stickers (stars, hearts, sparkles) gently drifting in the background */
export const FloatingStickers: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-[1]" aria-hidden="true">
      <div className="sticker-float-slow absolute top-[6%] left-[3%] text-[#F2B8C6]/55">
        <Heart className="w-6 h-6 fill-current" />
      </div>
      <div className="sticker-float-mid absolute top-[14%] right-[4%] text-[#E5C185]/60">
        <Star className="w-6 h-6 fill-current" />
      </div>
      <div className="sticker-float-fast absolute bottom-[12%] left-[4%] text-[#E5C185]/50">
        <Sparkles className="w-6 h-6" />
      </div>
      <div className="sticker-float-slow absolute bottom-[8%] right-[3%] text-[#F2B8C6]/50">
        <Heart className="w-5 h-5 fill-current" />
      </div>
      <div className="sticker-float-mid absolute top-[48%] left-[1.5%] text-[#F6D5DE]/40">
        <Star className="w-4 h-4 fill-current" />
      </div>
      <div className="sticker-float-fast absolute top-[54%] right-[1.5%] text-[#F6D5DE]/40">
        <Sparkles className="w-5 h-5" />
      </div>
    </div>
  );
};

/** Tactile corner page-turn buttons inside the 16:9 canvas */
export const NavArrowButton: React.FC<{
  direction: 'prev' | 'next';
  onClick: () => void;
  label?: string;
  className?: string;
}> = ({ direction, onClick, label, className = '' }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? (direction === 'prev' ? 'Previous page' : 'Next page')}
      className={`group inline-flex items-center gap-1.5 rounded-full bg-[#FBF4E6]/92 hover:bg-[#FFF9F0] border border-[#C9A68B] text-[#7A1F2E] shadow-[0_4px_12px_rgba(58,25,18,0.22)] px-3.5 py-2 text-sm font-serif transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${className}`}
    >
      {direction === 'prev' && (
        <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
      )}
      {label && <span className="font-hand text-lg leading-none">{label}</span>}
      {direction === 'next' && (
        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
      )}
    </button>
  );
};
