interface MonarchButterflyProps {
  variant: 'left' | 'center' | 'right';
  className?: string;
}

/**
 * Ilustrasi kupu-kupu monarch amber-obsidian beresolusi vektor dengan animasi
 * kepakan sayap 3D ringan (GPU-only) untuk kedalaman foreground Hero.
 */
export default function MonarchButterfly({ variant, className = '' }: MonarchButterflyProps) {
  const gradId = `monarchGrad-${variant}`;
  const innerGradId = `monarchInner-${variant}`;
  const glowId = `monarchGlow-${variant}`;

  const rotationClass =
    variant === 'left'
      ? '-rotate-[14deg]'
      : variant === 'right'
      ? 'rotate-[16deg]'
      : '-rotate-[8deg]';

  const delayStyle =
    variant === 'left'
      ? { animationDelay: '0s' }
      : variant === 'center'
      ? { animationDelay: '0.85s' }
      : { animationDelay: '0.4s' };

  return (
    <div
      className={`butterfly-float pointer-events-none select-none ${rotationClass} ${className}`}
      style={delayStyle}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 170"
        className="h-full w-full drop-shadow-[0_14px_24px_rgba(3,7,18,0.78)]"
      >
        <defs>
          <radialGradient id={gradId} cx="42%" cy="40%" r="68%">
            <stop offset="0%" stopColor="#fdba74" />
            <stop offset="42%" stopColor="#f97316" />
            <stop offset="78%" stopColor="#c2410c" />
            <stop offset="100%" stopColor="#431407" />
          </radialGradient>
          <linearGradient id={innerGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="55%" stopColor="#ea580c" />
            <stop offset="100%" stopColor="#7c2d12" />
          </linearGradient>
          <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fb923c" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#fb923c" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle warm ambient aura behind wings */}
        <circle cx="100" cy="86" r="72" fill={`url(#${glowId})`} />

        {/* Left Forewing + Hindwing */}
        <g className="butterfly-wing-left" style={delayStyle}>
          {/* Upper left forewing */}
          <path
            d="M 96 76 C 72 34, 24 12, 12 36 C 4 52, 22 80, 52 92 C 70 98, 86 92, 96 86 Z"
            fill={`url(#${gradId})`}
            stroke="#160a06"
            strokeWidth="4.2"
          />
          {/* Lower left hindwing */}
          <path
            d="M 95 88 C 72 90, 34 102, 30 128 C 28 148, 56 154, 78 136 C 90 124, 96 108, 97 94 Z"
            fill={`url(#${innerGradId})`}
            stroke="#160a06"
            strokeWidth="3.8"
          />
          {/* Obsidian wing veins */}
          <g stroke="#1c0d07" strokeWidth="1.9" fill="none" strokeLinecap="round">
            <path d="M 92 80 C 68 62, 42 46, 18 40" />
            <path d="M 92 82 C 66 72, 42 66, 20 62" />
            <path d="M 92 85 C 68 84, 48 82, 32 82" />
            <path d="M 92 92 C 74 108, 56 126, 40 138" />
            <path d="M 93 95 C 82 114, 70 130, 58 142" />
          </g>
          {/* White monarch edge specks */}
          <g fill="#fff7ed" opacity="0.92">
            <circle cx="19" cy="37" r="2.1" />
            <circle cx="15" cy="48" r="1.9" />
            <circle cx="21" cy="60" r="1.8" />
            <circle cx="30" cy="72" r="1.7" />
            <circle cx="35" cy="126" r="1.8" />
            <circle cx="43" cy="138" r="1.7" />
            <circle cx="56" cy="144" r="1.7" />
          </g>
        </g>

        {/* Right Forewing + Hindwing */}
        <g className="butterfly-wing-right" style={delayStyle}>
          {/* Upper right forewing */}
          <path
            d="M 104 76 C 128 34, 176 12, 188 36 C 196 52, 178 80, 148 92 C 130 98, 114 92, 104 86 Z"
            fill={`url(#${gradId})`}
            stroke="#160a06"
            strokeWidth="4.2"
          />
          {/* Lower right hindwing */}
          <path
            d="M 105 88 C 128 90, 166 102, 170 128 C 172 148, 144 154, 122 136 C 110 124, 104 108, 103 94 Z"
            fill={`url(#${innerGradId})`}
            stroke="#160a06"
            strokeWidth="3.8"
          />
          {/* Obsidian wing veins */}
          <g stroke="#1c0d07" strokeWidth="1.9" fill="none" strokeLinecap="round">
            <path d="M 108 80 C 132 62, 158 46, 182 40" />
            <path d="M 108 82 C 134 72, 158 66, 180 62" />
            <path d="M 108 85 C 132 84, 152 82, 168 82" />
            <path d="M 108 92 C 126 108, 144 126, 160 138" />
            <path d="M 107 95 C 118 114, 130 130, 142 142" />
          </g>
          {/* White monarch edge specks */}
          <g fill="#fff7ed" opacity="0.92">
            <circle cx="181" cy="37" r="2.1" />
            <circle cx="185" cy="48" r="1.9" />
            <circle cx="179" cy="60" r="1.8" />
            <circle cx="170" cy="72" r="1.7" />
            <circle cx="165" cy="126" r="1.8" />
            <circle cx="157" cy="138" r="1.7" />
            <circle cx="144" cy="144" r="1.7" />
          </g>
        </g>

        {/* Thorax, Abdomen & Delicate Antennae */}
        <g>
          <path
            d="M 97 65 C 93 52, 87 42, 80 35"
            fill="none"
            stroke="#1c0d07"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M 103 65 C 107 52, 113 42, 120 35"
            fill="none"
            stroke="#1c0d07"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="80" cy="35" r="2.2" fill="#fed7aa" />
          <circle cx="120" cy="35" r="2.2" fill="#fed7aa" />
          <ellipse cx="100" cy="78" rx="4.5" ry="11" fill="#180a06" />
          <ellipse cx="100" cy="105" rx="3.4" ry="18" fill="#180a06" />
          <circle cx="100" cy="66" r="4.2" fill="#180a06" />
        </g>
      </svg>
    </div>
  );
}
