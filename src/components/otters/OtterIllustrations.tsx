import React from 'react';
import type { OtterVariant } from '../../types/content';

interface OtterProps {
  variant: OtterVariant;
  className?: string;
}

/** Shared otter head + face details to keep all 6 illustrations cohesive & extra cute */
function OtterFace({
  cx = 100,
  cy = 96,
  happyEyes = false,
  wink = false,
  tilt = 0,
}: {
  cx?: number;
  cy?: number;
  happyEyes?: boolean;
  wink?: boolean;
  tilt?: number;
}) {
  return (
    <g transform={`rotate(${tilt} ${cx} ${cy})`}>
      {/* Ears */}
      <circle cx={cx - 34} cy={cy - 22} r="12" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.8" />
      <circle cx={cx - 34} cy={cy - 22} r="6.5" fill="#F1C7CC" />
      <circle cx={cx + 34} cy={cy - 22} r="12" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.8" />
      <circle cx={cx + 34} cy={cy - 22} r="6.5" fill="#F1C7CC" />

      {/* Head */}
      <ellipse cx={cx} cy={cy} rx="42" ry="34" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="3" />
      {/* Cream cheeks/face mask */}
      <ellipse cx={cx} cy={cy + 8} rx="33" ry="23" fill="#FBF1E1" />
      {/* Subtle fur tuft */}
      <path
        d={`M${cx - 8} ${cy - 33} Q${cx - 2} ${cy - 40} ${cx + 2} ${cy - 32} Q${cx + 8} ${cy - 38} ${cx + 12} ${cy - 31}`}
        fill="#9E6E4E"
        stroke="#4D2F20"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Rosy blush */}
      <ellipse cx={cx - 22} cy={cy + 8} rx="7.5" ry="4.5" fill="#F29DB0" opacity="0.65" />
      <ellipse cx={cx + 22} cy={cy + 8} rx="7.5" ry="4.5" fill="#F29DB0" opacity="0.65" />

      {/* Eyes */}
      {happyEyes ? (
        <>
          <path
            d={`M${cx - 21} ${cy - 1} Q${cx - 15} ${cy - 9} ${cx - 9} ${cy - 1}`}
            fill="none"
            stroke="#3B2317"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d={`M${cx + 9} ${cy - 1} Q${cx + 15} ${cy - 9} ${cx + 21} ${cy - 1}`}
            fill="none"
            stroke="#3B2317"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          <circle cx={cx - 15} cy={cy - 2} r="4.8" fill="#3B2317" />
          <circle cx={cx - 16.5} cy={cy - 4} r="1.8" fill="#FFFDF8" />
          {wink ? (
            <path
              d={`M${cx + 9} ${cy - 1} Q${cx + 15} ${cy - 8} ${cx + 21} ${cy - 1}`}
              fill="none"
              stroke="#3B2317"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ) : (
            <>
              <circle cx={cx + 15} cy={cy - 2} r="4.8" fill="#3B2317" />
              <circle cx={cx + 13.5} cy={cy - 4} r="1.8" fill="#FFFDF8" />
            </>
          )}
        </>
      )}

      {/* Nose & smile */}
      <ellipse cx={cx} cy={cy + 5} rx="6.2" ry="4.3" fill="#4D2F20" />
      <ellipse cx={cx - 1.5} cy={cy + 3.6} rx="1.8" ry="1.1" fill="#8B6857" />
      <path
        d={`M${cx - 7.5} ${cy + 12} Q${cx} ${cy + 18} ${cx} ${cy + 9} Q${cx} ${cy + 18} ${cx + 7.5} ${cy + 12}`}
        fill="none"
        stroke="#4D2F20"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Whiskers */}
      <g stroke="#6D4933" strokeWidth="1.6" strokeLinecap="round" opacity="0.7">
        <line x1={cx - 28} y1={cy + 4} x2={cx - 43} y2={cy + 2} />
        <line x1={cx - 27} y1={cy + 10} x2={cx - 41} y2={cy + 12} />
        <line x1={cx + 28} y1={cy + 4} x2={cx + 43} y2={cy + 2} />
        <line x1={cx + 27} y1={cy + 10} x2={cx + 41} y2={cy + 12} />
      </g>
    </g>
  );
}

export const OtterIllustration: React.FC<OtterProps> = ({ variant, className = '' }) => {
  switch (variant) {
    case 'party':
      return (
        <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Party otter with sparkler">
          {/* Soft blush aura */}
          <circle cx="100" cy="112" r="72" fill="#F9DCE3" opacity="0.55" />
          {/* Confetti stars */}
          <path d="M36 52 L39 59 L46 62 L39 65 L36 72 L33 65 L26 62 L33 59 Z" fill="#C99A4E" />
          <path d="M164 42 L166 47 L171 49 L166 51 L164 56 L162 51 L157 49 L162 47 Z" fill="#7A1F2E" opacity="0.7" />
          <circle cx="52" cy="148" r="3.5" fill="#E594A9" />
          <circle cx="152" cy="156" r="4" fill="#C99A4E" opacity="0.8" />
          {/* Tail */}
          <path
            d="M128 158 Q166 154 166 132 Q166 122 154 128 Q144 134 126 144 Z"
            fill="#8B5E42"
            stroke="#4D2F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Body */}
          <ellipse cx="96" cy="144" rx="40" ry="38" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="3" />
          <ellipse cx="96" cy="148" rx="26" ry="28" fill="#FBF1E1" />
          {/* Feet */}
          <ellipse cx="72" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="120" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          {/* Sparkler held in right paw */}
          <g transform="translate(148 92)">
            <line x1="-10" y1="36" x2="8" y2="-10" stroke="#7A4C34" strokeWidth="3.2" strokeLinecap="round" />
            <g stroke="#D9A34E" strokeWidth="2.2" strokeLinecap="round">
              <line x1="8" y1="-10" x2="8" y2="-28" />
              <line x1="8" y1="-10" x2="24" y2="-18" />
              <line x1="8" y1="-10" x2="22" y2="2" />
              <line x1="8" y1="-10" x2="-8" y2="-18" />
              <line x1="8" y1="-10" x2="-4" y2="-25" />
            </g>
            <circle cx="8" cy="-10" r="5" fill="#FFF7DC" stroke="#D9A34E" strokeWidth="1.8" />
          </g>
          {/* Face */}
          <OtterFace cx={96} cy={98} wink tilt={-4} />
          {/* Party hat */}
          <g transform="rotate(-10 92 60)">
            <polygon points="68,68 92,16 116,68" fill="#F2B8C6" stroke="#7A1F2E" strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M77 52 L107 52" stroke="#FFF8EE" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M84 36 L100 36" stroke="#7A1F2E" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
            <circle cx="92" cy="14" r="7.5" fill="#C99A4E" stroke="#7A1F2E" strokeWidth="2" />
          </g>
          {/* Paws */}
          <ellipse cx="64" cy="136" rx="11" ry="8" transform="rotate(-24 64 136)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="134" cy="126" rx="11" ry="8" transform="rotate(-38 134 126)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
        </svg>
      );

    case 'welcome':
      return (
        <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Welcoming otter with daisy bouquet">
          <circle cx="100" cy="108" r="72" fill="#F9DCE3" opacity="0.52" />
          {/* Tail */}
          <path
            d="M72 162 Q36 160 32 138 Q30 126 44 132 Q54 136 74 146 Z"
            fill="#8B5E42"
            stroke="#4D2F20"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Body */}
          <ellipse cx="102" cy="145" rx="39" ry="37" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="3" />
          <ellipse cx="102" cy="149" rx="25" ry="27" fill="#FBF1E1" />
          {/* Cute knit scarf */}
          <path
            d="M72 122 Q102 135 132 122 Q134 132 102 142 Q70 132 72 122 Z"
            fill="#7A1F2E"
            stroke="#4D2F20"
            strokeWidth="2.2"
          />
          <rect x="112" y="130" width="12" height="26" rx="4" transform="rotate(8 118 143)" fill="#992A3C" stroke="#4D2F20" strokeWidth="2" />
          {/* Feet */}
          <ellipse cx="80" cy="177" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="124" cy="177" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          {/* Face */}
          <OtterFace cx={102} cy={92} happyEyes tilt={3} />
          {/* Little daisy bouquet in left paw */}
          <g transform="translate(56 124) rotate(-14)">
            <line x1="0" y1="22" x2="-6" y2="-10" stroke="#6E825E" strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="22" x2="8" y2="-6" stroke="#6E825E" strokeWidth="3" strokeLinecap="round" />
            <circle cx="-6" cy="-12" r="9" fill="#FFFDF7" stroke="#D9B8A0" strokeWidth="1.5" />
            <circle cx="-6" cy="-12" r="4" fill="#E3B35A" />
            <circle cx="9" cy="-8" r="8" fill="#F2B8C6" stroke="#7A1F2E" strokeWidth="1.2" />
            <circle cx="9" cy="-8" r="3.4" fill="#FFF6DE" />
          </g>
          {/* Paws */}
          <ellipse cx="64" cy="138" rx="11" ry="8" transform="rotate(-12 64 138)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="142" cy="118" rx="10" ry="13" transform="rotate(28 142 118)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
          {/* Tiny heart float */}
          <path d="M158 76 C150 69 148 63 153 60 C156 58 158 61 158 63 C158 61 160 58 163 60 C168 63 166 69 158 76 Z" fill="#C94B66" />
          <path d="M40 62 L42.5 68 L48.5 70.5 L42.5 73 L40 79 L37.5 73 L31.5 70.5 L37.5 68 Z" fill="#C99A4E" />
        </svg>
      );

    case 'happy':
      return (
        <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Happy otter hugging a heart">
          <circle cx="100" cy="108" r="74" fill="#F9DCE3" opacity="0.6" />
          {/* Floating sparkles */}
          <path d="M38 66 L41 73 L48 76 L41 79 L38 86 L35 79 L28 76 L35 73 Z" fill="#C99A4E" />
          <path d="M162 60 L165 66 L171 68 L165 71 L162 77 L159 71 L153 68 L159 66 Z" fill="#C99A4E" />
          {/* Body */}
          <ellipse cx="100" cy="144" rx="40" ry="38" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="3" />
          <ellipse cx="100" cy="148" rx="26" ry="28" fill="#FBF1E1" />
          {/* Feet */}
          <ellipse cx="76" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="124" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          {/* Face */}
          <OtterFace cx={100} cy={90} happyEyes />
          {/* Big cozy heart hugged in front */}
          <path
            d="M100 166 C72 146 66 126 82 117 C91 112 97 119 100 124 C103 119 109 112 118 117 C134 126 128 146 100 166 Z"
            fill="#C94B66"
            stroke="#6E1D2A"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <ellipse cx="86" cy="127" rx="5" ry="3" transform="rotate(-30 86 127)" fill="#F9DCE3" opacity="0.7" />
          {/* Paws hugging the heart */}
          <ellipse cx="72" cy="138" rx="11" ry="8.5" transform="rotate(14 72 138)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="128" cy="138" rx="11" ry="8.5" transform="rotate(-14 128 138)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
        </svg>
      );

    case 'wishes':
      return (
        <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Otter holding a glowing wish star">
          <circle cx="100" cy="108" r="74" fill="#FBEAC7" opacity="0.55" />
          {/* Twinkling halo */}
          <path d="M40 50 L43 58 L51 61 L43 64 L40 72 L37 64 L29 61 L37 58 Z" fill="#C99A4E" />
          <path d="M164 68 L167 74 L173 77 L167 80 L164 86 L161 80 L155 77 L161 74 Z" fill="#E594A9" />
          <circle cx="154" cy="44" r="3.5" fill="#C99A4E" />
          <circle cx="48" cy="126" r="3.5" fill="#E594A9" />
          {/* Body */}
          <ellipse cx="100" cy="144" rx="40" ry="38" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="3" />
          <ellipse cx="100" cy="148" rx="26" ry="28" fill="#FBF1E1" />
          {/* Feet */}
          <ellipse cx="76" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="124" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          {/* Face */}
          <OtterFace cx={100} cy={90} />
          {/* Cute little bow tie */}
          <polygon points="88,122 100,127 88,132" fill="#F2B8C6" stroke="#7A1F2E" strokeWidth="1.6" />
          <polygon points="112,122 100,127 112,132" fill="#F2B8C6" stroke="#7A1F2E" strokeWidth="1.6" />
          <circle cx="100" cy="127" r="3.5" fill="#7A1F2E" />
          {/* Glowing wish jar */}
          <g transform="translate(100 144)">
            <rect x="-18" y="-14" width="36" height="32" rx="10" fill="#FFF7DF" fillOpacity="0.92" stroke="#7A4C34" strokeWidth="2.4" />
            <rect x="-14" y="-20" width="28" height="8" rx="3" fill="#D5A668" stroke="#6E4427" strokeWidth="2" />
            <path d="M0 -5 L3 1 L10 2 L5 6 L6 13 L0 9 L-6 13 L-5 6 L-10 2 L-3 1 Z" fill="#F2B544" stroke="#B67A21" strokeWidth="1.3" strokeLinejoin="round" />
          </g>
          {/* Paws */}
          <ellipse cx="74" cy="144" rx="11" ry="8" transform="rotate(10 74 144)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="126" cy="144" rx="11" ry="8" transform="rotate(-10 126 144)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
        </svg>
      );

    case 'letter':
      return (
        <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Otter holding a wax-sealed letter">
          <circle cx="100" cy="108" r="74" fill="#F6E5D4" opacity="0.65" />
          {/* Little floating hearts */}
          <path d="M150 56 C142 49 140 43 145 40 C148 38 150 41 150 43 C150 41 152 38 155 40 C160 43 158 49 150 56 Z" fill="#C94B66" opacity="0.85" />
          <path d="M44 74 C38 69 36 64 40 62 C42 61 44 63 44 65 C44 63 46 61 48 62 C52 64 50 69 44 74 Z" fill="#E594A9" />
          {/* Body */}
          <ellipse cx="100" cy="144" rx="40" ry="38" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="3" />
          <ellipse cx="100" cy="148" rx="26" ry="28" fill="#FBF1E1" />
          {/* Feet */}
          <ellipse cx="76" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="124" cy="176" rx="14" ry="8" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.6" />
          {/* Face */}
          <OtterFace cx={100} cy={90} wink tilt={3} />
          {/* Love envelope held in front */}
          <g transform="translate(100 144) rotate(-5)">
            <rect x="-28" y="-18" width="56" height="36" rx="5" fill="#FFF9F0" stroke="#7A4C34" strokeWidth="2.5" />
            <path d="M-27 -16 L0 5 L27 -16" fill="#F8E7D2" stroke="#7A4C34" strokeWidth="2.4" strokeLinejoin="round" />
            <circle cx="0" cy="4" r="7.5" fill="#7A1F2E" />
            <path d="M0 7 C-3.2 4.5 -3.6 2.2 -1.8 1.4 C-0.8 1 0 2 0 2.5 C0 2 0.8 1 1.8 1.4 C3.6 2.2 3.2 4.5 0 7 Z" fill="#FBF4E6" />
          </g>
          {/* Paws */}
          <ellipse cx="68" cy="142" rx="11" ry="8" transform="rotate(14 68 142)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
          <ellipse cx="132" cy="142" rx="11" ry="8" transform="rotate(-14 132 142)" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.6" />
        </svg>
      );

    case 'closing':
      return (
        <svg viewBox="0 0 240 200" className={className} role="img" aria-label="Two cozy otters celebrating together">
          <circle cx="120" cy="112" r="82" fill="#F9DCE3" opacity="0.55" />
          {/* Floating hearts & sparkles */}
          <path d="M120 44 C106 33 102 22 111 17 C116 14 120 19 120 22 C120 19 124 14 129 17 C138 22 134 33 120 44 Z" fill="#B83B57" />
          <path d="M52 56 L55 63 L62 66 L55 69 L52 76 L49 69 L42 66 L49 63 Z" fill="#C99A4E" />
          <path d="M190 50 L193 57 L200 60 L193 63 L190 70 L187 63 L180 60 L187 57 Z" fill="#C99A4E" />
          {/* Left otter body */}
          <ellipse cx="86" cy="146" rx="34" ry="34" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.8" />
          <ellipse cx="86" cy="150" rx="22" ry="24" fill="#FBF1E1" />
          {/* Right otter body */}
          <ellipse cx="154" cy="146" rx="34" ry="34" fill="#B07D5A" stroke="#4D2F20" strokeWidth="2.8" />
          <ellipse cx="154" cy="150" rx="22" ry="24" fill="#FBF1E1" />
          {/* Shared cozy pink scarf */}
          <path
            d="M58 124 Q120 142 182 124 Q182 134 120 150 Q58 134 58 124 Z"
            fill="#F2B8C6"
            stroke="#7A1F2E"
            strokeWidth="2.2"
          />
          {/* Left face */}
          <g transform="translate(86 96) scale(0.84)">
            <OtterFace cx={0} cy={0} happyEyes tilt={8} />
          </g>
          {/* Right face */}
          <g transform="translate(154 96) scale(0.84)">
            <OtterFace cx={0} cy={0} happyEyes tilt={-8} />
          </g>
          {/* Feet */}
          <ellipse cx="68" cy="176" rx="12" ry="7" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.4" />
          <ellipse cx="102" cy="176" rx="12" ry="7" fill="#8B5E42" stroke="#4D2F20" strokeWidth="2.4" />
          <ellipse cx="138" cy="176" rx="12" ry="7" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.4" />
          <ellipse cx="172" cy="176" rx="12" ry="7" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.4" />
          {/* Holding paws in center */}
          <ellipse cx="115" cy="150" rx="9" ry="7" fill="#9E6E4E" stroke="#4D2F20" strokeWidth="2.4" />
          <ellipse cx="125" cy="150" rx="9" ry="7" fill="#B07D5A" stroke="#4D2F20" strokeWidth="2.4" />
        </svg>
      );
  }
};
