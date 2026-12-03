import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NewsPage from './pages/NewsPage';
import EducationPage from './pages/EducationPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DisclaimerPage from './pages/DisclaimerPage';
import CreativeCursor from './components/creative/CreativeCursor';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-[#030712] px-6 pt-24 text-center">
      <p className="font-mono text-sm text-amber-300">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-white">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        Alamat yang Anda buka tidak tersedia di Kosmika Labs. Silakan kembali ke beranda atau
        jelajahi portofolio proyek kami.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-200"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <CreativeCursor />
      {/* Subtle tactile film-grain texture across all pages */}
      <div
        aria-hidden="true"
        className="cosmic-grain pointer-events-none fixed inset-0 z-[55] opacity-[0.032] mix-blend-overlay"
      />
      <div className="flex min-h-screen flex-col bg-[#030712] text-slate-100">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<ArticleDetailPage articleType="news" />} />
            <Route path="/education" element={<EducationPage />} />
            <Route
              path="/education/:slug"
              element={<ArticleDetailPage articleType="education" />}
            />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
