import { useState } from 'react';

type VisualVariant =
  | 'satellite'
  | 'datacenter'
  | 'telemetry'
  | 'neural-mesh'
  | 'iot-grid'
  | 'web-platform'
  | 'quantum'
  | 'rust-axum'
  | 'threejs-webgl'
  | 'llm-rag';

interface EditorialVisualProps {
  src?: string;
  alt: string;
  variant: VisualVariant;
  className?: string;
}

function BlueprintSvg({ variant }: { variant: VisualVariant }) {
  switch (variant) {
    case 'neural-mesh':
    case 'llm-rag':
      return (
        <svg viewBox="0 0 640 420" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="ragGlow" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
              <stop offset="60%" stopColor="#7c3aed" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#090f1e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="420" fill="#090f1e" />
          <rect width="640" height="420" fill="url(#ragGlow)" />
          <g stroke="#1e293b" strokeWidth="1">
            <line x1="0" y1="105" x2="640" y2="105" />
            <line x1="0" y1="210" x2="640" y2="210" />
            <line x1="0" y1="315" x2="640" y2="315" />
            <line x1="160" y1="0" x2="160" y2="420" />
            <line x1="320" y1="0" x2="320" y2="420" />
            <line x1="480" y1="0" x2="480" y2="420" />
          </g>
          <g stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.5">
            <line x1="120" y1="150" x2="290" y2="120" />
            <line x1="120" y1="150" x2="290" y2="260" />
            <line x1="120" y1="280" x2="290" y2="260" />
            <line x1="290" y1="120" x2="470" y2="190" />
            <line x1="290" y1="260" x2="470" y2="190" />
            <line x1="470" y1="190" x2="545" y2="140" />
            <line x1="470" y1="190" x2="545" y2="265" />
          </g>
          <g>
            {[
              [120, 150, '#38bdf8'],
              [120, 280, '#818cf8'],
              [290, 120, '#38bdf8'],
              [290, 260, '#a78bfa'],
              [470, 190, '#38bdf8'],
              [545, 140, '#e2e8f0'],
              [545, 265, '#818cf8'],
            ].map(([cx, cy, color], idx) => (
              <g key={idx}>
                <circle cx={Number(cx)} cy={Number(cy)} r="14" fill={String(color)} fillOpacity="0.14" />
                <circle cx={Number(cx)} cy={Number(cy)} r="5" fill={String(color)} />
              </g>
            ))}
          </g>
        </svg>
      );

    case 'rust-axum':
    case 'web-platform':
      return (
        <svg viewBox="0 0 640 420" className="h-full w-full" aria-hidden="true">
          <rect width="640" height="420" fill="#090f1e" />
          <g stroke="#1e293b" strokeWidth="1">
            <line x1="80" y1="70" x2="560" y2="70" />
            <line x1="80" y1="350" x2="560" y2="350" />
          </g>
          <rect x="80" y="105" width="145" height="90" rx="8" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.55" />
          <rect x="248" y="105" width="145" height="90" rx="8" fill="#0f172a" stroke="#7c3aed" strokeOpacity="0.6" />
          <rect x="415" y="105" width="145" height="90" rx="8" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.55" />
          <path d="M 225 150 L 248 150 M 393 150 L 415 150" stroke="#38bdf8" strokeWidth="2" />
          <rect x="115" y="245" width="410" height="72" rx="8" fill="#0f172a" stroke="#334155" />
          <path d="M 152 195 L 152 245 M 320 195 L 320 245 M 488 195 L 488 245" stroke="#475569" strokeDasharray="4 4" />
          <text x="152" y="154" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontFamily="JetBrains Mono, monospace">
            Client SPA
          </text>
          <text x="320" y="154" textAnchor="middle" fill="#c4b5fd" fontSize="13" fontFamily="JetBrains Mono, monospace">
            api.ts Layer
          </text>
          <text x="488" y="154" textAnchor="middle" fill="#7dd3fc" fontSize="13" fontFamily="JetBrains Mono, monospace">
            Rust Axum
          </text>
          <text x="320" y="286" textAnchor="middle" fill="#94a3b8" fontSize="12" fontFamily="JetBrains Mono, monospace">
            PostgreSQL · Timescale · Edge Cache
          </text>
        </svg>
      );

    case 'threejs-webgl':
    case 'iot-grid':
    default:
      return (
        <svg viewBox="0 0 640 420" className="h-full w-full" aria-hidden="true">
          <defs>
            <radialGradient id="orbitalField" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
              <stop offset="60%" stopColor="#4c1d95" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#090f1e" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="640" height="420" fill="#090f1e" />
          <rect width="640" height="420" fill="url(#orbitalField)" />
          <circle cx="320" cy="210" r="145" fill="none" stroke="#1e293b" strokeWidth="1" />
          <circle cx="320" cy="210" r="102" fill="none" stroke="#38bdf8" strokeOpacity="0.32" strokeDasharray="5 7" />
          <ellipse
            cx="320"
            cy="210"
            rx="190"
            ry="66"
            transform="rotate(-18 320 210)"
            fill="none"
            stroke="#7c3aed"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <ellipse
            cx="320"
            cy="210"
            rx="160"
            ry="52"
            transform="rotate(22 320 210)"
            fill="none"
            stroke="#38bdf8"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <circle cx="320" cy="210" r="16" fill="#0ea5e9" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.5" />
          <circle cx="482" cy="158" r="5" fill="#bae6fd" />
          <circle cx="176" cy="264" r="4.5" fill="#c4b5fd" />
        </svg>
      );
  }
}

export default function EditorialVisual({
  src,
  alt,
  variant,
  className = '',
}: EditorialVisualProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className={`relative overflow-hidden bg-[#090f1e] ${className}`}>
        <BlueprintSvg variant={variant} />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#090f1e] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
