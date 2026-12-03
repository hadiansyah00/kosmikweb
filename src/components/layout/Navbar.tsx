import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/projects', label: 'Proyek' },
  { to: '/news', label: 'Berita' },
  { to: '/education', label: 'Edukasi' },
  { to: '/about', label: 'Tentang' },
  { to: '/contact', label: 'Kontak' },
] as const;

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const top = window.scrollY;
      setScrolled(top > 28);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, top / docHeight)) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#050712]/82 backdrop-blur-xl shadow-[0_8px_32px_rgba(3,7,18,0.55)]'
          : 'border-b border-white/[0.06] bg-[#05040f]/55 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2.5 font-display text-2xl font-bold tracking-wide text-white transition-colors hover:text-amber-200 whitespace-nowrap shrink-0"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(251,191,36,0.8)] transition-transform duration-200 group-hover:scale-125"
          />
          <span>Kosmika Labs</span>
        </Link>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1 transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-amber-200 after:absolute after:inset-x-0 after:-bottom-[21px] after:h-[2px] after:bg-amber-300'
                    : 'text-slate-300 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-amber-300/35 bg-amber-300/10 px-4 py-2 text-xs font-semibold tracking-wide text-amber-100 transition-all duration-150 hover:border-amber-300/70 hover:bg-amber-300/20 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 whitespace-nowrap shrink-0"
          >
            <span>Mulai Proyek</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-amber-300/80 via-amber-200 to-sky-300/80 transition-transform duration-75"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi seluler"
          className="border-t border-slate-800/80 bg-[#060916]/95 px-6 py-4 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <NavLink
                to="/"
                end
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive ? 'bg-amber-400/15 text-amber-200' : 'text-slate-200 hover:bg-slate-900'
                  }`
                }
              >
                Beranda
              </NavLink>
            </li>
            {NAV_LINKS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-amber-400/15 text-amber-200'
                        : 'text-slate-200 hover:bg-slate-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
