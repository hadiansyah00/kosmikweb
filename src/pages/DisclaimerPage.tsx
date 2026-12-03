import { usePageMeta } from '../hooks/usePageMeta';

export default function DisclaimerPage() {
  usePageMeta({
    title: 'Disclaimer Editorial',
    description:
      'Disclaimer resmi Kosmika Labs mengenai akurasi informasi berita teknologi, penggunaan contoh kode pemrograman, serta tautan pihak ketiga.',
  });

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <article className="mx-auto max-w-[78ch] px-6 lg:px-10">
        <header className="border-b border-slate-800 pb-8">
          <p className="text-xs font-medium text-sky-300">Pemberitahuan Hukum</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Disclaimer
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Pembaruan terakhir: 2 Desember 2026 · Kosmika Labs
          </p>
        </header>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.8] text-slate-300">
          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              01. Akurasi Informasi Editorial
            </h2>
            <p className="mt-3">
              Seluruh informasi berita teknologi, analisis industri, dan materi edukasi yang
              dipublikasikan di Kosmika Labs disusun dengan iktikad baik untuk tujuan informasi
              umum dan pembelajaran teknis. Meskipun redaksi kami berupaya menjaga ketepatan serta
              keterkinian data, Kosmika Labs tidak memberikan jaminan tersurat maupun tersirat atas
              kelengkapan atau keandalan absolut untuk situasi operasional tertentu.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              02. Penggunaan Cuplikan Kode dan Tutorial
            </h2>
            <p className="mt-3">
              Contoh kode pemrograman (Rust, TypeScript, konfigurasi jaringan, atau skrip AI) pada
              halaman Edukasi disajikan sebagai referensi pembelajaran. Sebelum menerapkan potongan
              kode atau pola arsitektur ke lingkungan produksi, pengembang wajib melakukan audit
              keamanan, pengujian beban, serta penyesuaian terhadap kebijakan kepatuhan organisasi
              masing-masing.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              03. Tautan Eksternal dan Pengungkapan Iklan
            </h2>
            <p className="mt-3">
              Situs ini dapat menayangkan slot iklan terkelola (seperti Google AdSense) yang
              dipisahkan secara jelas dari konten editorial utama. Penayangan iklan tidak
              merupakan bentuk rekomendasi langsung dari redaksi Kosmika Labs terhadap produk atau
              layanan pihak pengiklan.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              04. Persetujuan
            </h2>
            <p className="mt-3">
              Dengan mengakses dan menggunakan situs web Kosmika Labs, Anda menyatakan telah membaca
              dan menyetujui seluruh ketentuan dalam Disclaimer ini. Untuk pertanyaan terkait hak
              cipta atau koreksi editorial, hubungi{' '}
              <span className="text-sky-300">halo@kosmikalabs.id</span>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
