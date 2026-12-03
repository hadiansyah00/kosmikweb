const DISCIPLINES = [
  'REKAYASA AI & VISI ORBITAL',
  'GRAFIKA WEBGL & THREE.JS',
  'SISTEM KRITIS RUST AXUM',
  'TIPOGRAFI KINETIK',
  'TELEMETRI GEOSPASIAL',
  'ANTARMUKA KREATIF 60FPS',
  'EDITORIAL TEKNOLOGI',
  'ARSITEKTUR RAG LOKAL',
] as const;

export default function KineticMarquee() {
  return (
    <div
      aria-label="Disiplin kreatif dan rekayasa Kosmika Labs"
      className="relative overflow-hidden border-y border-slate-800/80 bg-[#050814] py-4 select-none"
    >
      {/* Edge fade masks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#050814] to-transparent sm:w-28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#050814] to-transparent sm:w-28"
      />

      <div className="animate-kinetic-marquee flex items-center gap-8">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex shrink-0 items-center gap-8"
          >
            {DISCIPLINES.map((label) => (
              <span key={`${dupIndex}-${label}`} className="inline-flex items-center gap-8">
                <span className="font-display text-sm font-bold tracking-[0.22em] text-slate-300/90 uppercase sm:text-base">
                  {label}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-amber-400/75"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
