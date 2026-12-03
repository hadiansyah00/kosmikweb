import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { HERO_ASSETS } from '../data/projects';
import { usePageMeta } from '../hooks/usePageMeta';

const PRINCIPLES = [
  {
    index: '01.',
    title: 'Rekayasa Berbasis Bukti',
    body: 'Setiap keputusan arsitektur—dari kuantisasi model visi komputer hingga desain API Rust Axum—didukung pengujian beban dan tolok ukur latensi nyata.',
  },
  {
    index: '02.',
    title: 'Kedaulatan & Keamanan Data',
    body: 'Kami merancang sistem kecerdasan buatan yang dapat berjalan penuh di infrastruktur lokal (on-premise) guna melindungi kerahasiaan data institusi dan publik.',
  },
  {
    index: '03.',
    title: 'Keterbukaan Pengetahuan Teknis',
    body: 'Melalui rubrik Berita Teknologi dan Edukasi, kami mendokumentasikan praktik terbaik pengembangan sistem modern berbahasa Indonesia untuk mempercepat regenerasi insinyur.',
  },
];

export default function AboutPage() {
  usePageMeta({
    title: 'Tentang Kami',
    description:
      'Profil Kosmika Labs, visi rekayasa kecerdasan buatan dan sistem orbital, serta biografi pendiri Dr. Raka Pradipta.',
  });

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <div className="mx-auto max-w-[1100px] px-6 lg:px-10">
        <header className="max-w-3xl">
          <p className="text-xs font-medium tracking-wide text-sky-300">
            Profil Perusahaan &amp; Pendiri
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Membangun fondasi kecerdasan buatan yang presisi dan berdaya tahan tinggi.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-slate-300">
            Kosmika Labs didirikan di Jakarta sebagai laboratorium rekayasa perangkat lunak dan
            media riset independen yang berfokus pada kecerdasan buatan terapan, sistem observasi
            geospasial, serta infrastruktur backend berkinerja tinggi berbasis Rust.
          </p>
        </header>

        {/* Founder Profile */}
        <section
          aria-labelledby="founder-heading"
          className="mt-14 grid grid-cols-1 items-stretch gap-10 rounded-2xl border border-slate-800 bg-[#0b1222] p-6 sm:p-10 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900 lg:h-full">
              <img
                src={HERO_ASSETS.founderPortrait}
                alt="Dr. Raka Pradipta, Pendiri dan Principal AI Architect Kosmika Labs"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium text-sky-300">Pendiri &amp; Principal AI Architect</p>
            <h2
              id="founder-heading"
              className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl"
            >
              Dr. Raka Pradipta
            </h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-slate-300">
              <p>
                Memiliki latar belakang doktoral di bidang Komputasi Terdistribusi dan Visi
                Komputer Geospasial, Raka telah memimpin pengembangan sistem analitik citra satelit
                dan orkestrasi klaster inferensi untuk berbagai lembaga riset dan operator
                infrastruktur vital di Asia Tenggara.
              </p>
              <p>
                Melalui Kosmika Labs, ia mendorong standar rekayasa modern yang menggabungkan
                antarmuka web ekspresif dengan keamanan memori Rust (Axum) di sisi server, sekaligus
                membina ekosistem literasi teknologi berbahasa Indonesia yang mendalam dan terverifikasi.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-2 gap-6 border-t border-slate-800 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-white">12+</p>
                <p className="mt-1 text-xs text-slate-400">Tahun Riset &amp; Rekayasa</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-white">18</p>
                <p className="mt-1 text-xs text-slate-400">Sistem Produksi Aktif</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold tabular-nums text-white">100%</p>
                <p className="mt-1 text-xs text-slate-400">Kontrak API Type-Safe</p>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Principles */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-white">
            Prinsip Kerja Kosmika Labs
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-slate-800 pt-8 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <div key={item.index}>
                <span className="font-mono text-sm text-sky-400">{item.index}</span>
                <h3 className="mt-2.5 font-display text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Architecture Note */}
        <section className="mt-16 rounded-2xl border border-slate-800 bg-[#090f1e] p-8 sm:flex sm:items-center sm:justify-between sm:gap-8">
          <div className="max-w-xl">
            <h2 className="font-display text-xl font-bold text-white">
              Tertarik berkolaborasi atau meninjau arsitektur sistem kami?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Hubungi tim Kosmika Labs untuk diskusi proyek AI, integrasi backend Rust Axum, atau
              kontribusi redaksi teknologi.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-300 sm:mt-0 whitespace-nowrap shrink-0"
          >
            <span>Hubungi Tim Kami</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </div>
  );
}
