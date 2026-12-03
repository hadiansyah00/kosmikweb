import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

type AdPlacement = 'header' | 'in-article' | 'sidebar';

interface AdSenseSlotProps {
  placement: AdPlacement;
  slotId?: string;
}

const PLACEMENT_META: Record<
  AdPlacement,
  { label: string; dimensions: string; minHeightClass: string }
> = {
  header: {
    label: 'Leaderboard Responsif',
    dimensions: '728 × 90 / Fluid',
    minHeightClass: 'min-h-[96px]',
  },
  'in-article': {
    label: 'In-Article Native',
    dimensions: 'Fluid · Auto-Format',
    minHeightClass: 'min-h-[120px]',
  },
  sidebar: {
    label: 'Sidebar Persegi Panjang',
    dimensions: '300 × 250 / Sticky',
    minHeightClass: 'min-h-[250px]',
  },
};

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

export default function AdSenseSlot({ placement, slotId = '1049283746' }: AdSenseSlotProps) {
  const { pathname } = useLocation();
  const pushedRef = useRef(false);
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
  const clientId = env.VITE_ADSENSE_CLIENT_ID || '';
  const hasRealPublisherId = Boolean(
    clientId && clientId.startsWith('ca-pub-') && !clientId.includes('0000000000')
  );

  useEffect(() => {
    pushedRef.current = false;
    if (!hasRealPublisherId) return;

    try {
      if (!pushedRef.current) {
        window.adsbygoogle = window.adsbygoogle || [];
        window.adsbygoogle.push({});
        pushedRef.current = true;
      }
    } catch {
      // Abaikan galat inisialisasi ganda saat navigasi SPA
    }
  }, [pathname, hasRealPublisherId, slotId]);

  const meta = PLACEMENT_META[placement];

  return (
    <aside
      aria-label={`Ruang Iklan ${meta.label}`}
      data-testid={`adsense-slot-${placement}`}
      className={`my-6 flex flex-col justify-center rounded-xl border border-slate-800/90 bg-[#090f1e] px-5 py-4 ${meta.minHeightClass}`}
    >
      <div className="flex items-center justify-between gap-4 text-[11px] text-slate-500">
        <span>Ruang Iklan · Google AdSense</span>
        <span className="font-mono tabular-nums">{meta.dimensions}</span>
      </div>

      {hasRealPublisherId ? (
        <ins
          key={`${pathname}-${slotId}`}
          className="adsbygoogle mt-2 block w-full"
          style={{ display: 'block' }}
          data-ad-client={clientId}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      ) : (
        <div className="mt-2.5 flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-slate-400">
            Slot <strong className="font-medium text-slate-200">{meta.label}</strong> siap
            diaktifkan dengan reservasi tinggi deterministik (anti-CLS) melalui variabel{' '}
            <code className="font-mono text-sky-300">VITE_ADSENSE_CLIENT_ID</code>.
          </p>
        </div>
      )}
    </aside>
  );
}
