import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/90 bg-[#030712]">
      <div className="mx-auto max-w-[1220px] px-6 py-14 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="font-display text-lg font-bold tracking-tight text-white"
            >
              Kosmika Labs
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Studio rekayasa kecerdasan buatan, arsitektur sistem modern, serta ruang publikasi
              berita teknologi dan edukasi pemrograman berbahasa Indonesia.
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Jakarta Selatan, Indonesia · halo@kosmikalabs.id
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-slate-200">Navigasi</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/projects" className="transition-colors hover:text-sky-300">
                  Portofolio Proyek
                </Link>
              </li>
              <li>
                <Link to="/news" className="transition-colors hover:text-sky-300">
                  Berita Teknologi
                </Link>
              </li>
              <li>
                <Link to="/education" className="transition-colors hover:text-sky-300">
                  Edukasi &amp; Tutorial
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-slate-200">Perusahaan</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/about" className="transition-colors hover:text-sky-300">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-sky-300">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-slate-200">
              Kepatuhan &amp; Legal
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/privacy-policy" className="transition-colors hover:text-sky-300">
                  Kebijakan Privasi (AdSense &amp; DART)
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="transition-colors hover:text-sky-300">
                  Disclaimer Editorial
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="transition-colors hover:text-sky-300"
                >
                  Peta Situs XML
                </a>
              </li>
              <li>
                <a
                  href="/ads.txt"
                  className="transition-colors hover:text-sky-300"
                >
                  Verifikasi ads.txt
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Kosmika Labs. Seluruh hak cipta dilindungi.</p>
          <p>Didesain dengan standar editorial independen dan arsitektur siap API Rust Axum.</p>
        </div>
      </div>
    </footer>
  );
}
