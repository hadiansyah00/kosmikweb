import { usePageMeta } from '../hooks/usePageMeta';

export default function PrivacyPolicyPage() {
  usePageMeta({
    title: 'Kebijakan Privasi',
    description:
      'Kebijakan privasi Kosmika Labs termasuk pengelolaan data pribadi, cookie pihak ketiga, serta klausul Google AdSense dan Google DART Cookie.',
  });

  return (
    <div className="min-h-screen bg-[#030712] pb-24 pt-28">
      <article className="mx-auto max-w-[78ch] px-6 lg:px-10">
        <header className="border-b border-slate-800 pb-8">
          <p className="text-xs font-medium text-sky-300">Kepatuhan &amp; Privasi</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Kebijakan Privasi
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Pembaruan terakhir: 2 Desember 2026 · Kosmika Labs
          </p>
        </header>

        <div className="mt-10 space-y-8 text-[15px] leading-[1.8] text-slate-300">
          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              01. Ruang Lingkup Kebijakan
            </h2>
            <p className="mt-3">
              Privasi pengunjung merupakan prioritas utama bagi Kosmika Labs. Dokumen Kebijakan
              Privasi ini menjelaskan jenis informasi yang dikumpulkan, dicatat, dan bagaimana kami
              menggunakannya saat Anda mengakses situs web, membaca artikel berita teknologi,
              mempelajari materi edukasi, maupun mengirim formulir kontak.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              02. Berkas Log dan Data Analitik Standar
            </h2>
            <p className="mt-3">
              Kosmika Labs mengikuti prosedur standar penggunaan berkas log server. Informasi yang
              dicatat meliputi alamat protokol internet (IP), jenis peramban, penyedia layanan
              internet (ISP), stempel tanggal dan waktu, halaman rujukan, serta jumlah klik untuk
              menganalisis tren lalu lintas, mengelola keamanan situs, dan meningkatkan performa
              pemuatan halaman. Data tersebut tidak ditautkan dengan informasi identitas pribadi.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              03. Google AdSense dan Cookie DART DoubleClick
            </h2>
            <p className="mt-3">
              Google merupakan salah satu vendor pihak ketiga di situs kami. Google menggunakan
              cookie—yang dikenal sebagai <strong>cookie DART</strong>—untuk menayangkan iklan
              kepada pengunjung berdasarkan kunjungan mereka ke situs ini dan situs lain di
              internet.
            </p>
            <p className="mt-3">
              Pengunjung dapat memilih untuk menolak penggunaan cookie DART dan iklan yang
              dipersonalisasi kapan saja dengan mengunjungi halaman Kebijakan Privasi jaringan iklan
              dan konten Google melalui pengaturan iklan Google (Google Ads Settings).
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              04. Mitra Periklanan Pihak Ketiga
            </h2>
            <p className="mt-3">
              Server iklan atau jaringan iklan pihak ketiga dapat menggunakan teknologi seperti
              cookie, JavaScript, atau Web Beacon pada tautan iklan yang muncul di Kosmika Labs.
              Kosmika Labs tidak memiliki akses maupun kendali atas cookie yang digunakan oleh
              pengiklan pihak ketiga. Kami menganjurkan Anda meninjau kebijakan privasi masing-masing
              jaringan iklan pihak ketiga untuk informasi lebih rinci mengenai praktik pengelolaan
              data dan prosedur opt-out.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-white">
              05. Formulir Kontak dan Hak Pengguna
            </h2>
            <p className="mt-3">
              Data yang Anda kirimkan secara sukarela melalui halaman Kontak (nama, alamat surel,
              organisasi, dan isi pesan) digunakan semata-mata untuk menanggapi permintaan
              konsultasi atau korespondensi redaksi. Kami tidak menjual atau menyewakan data pribadi
              pengguna kepada pihak mana pun. Anda berhak meminta penghapusan riwayat korespondensi
              dengan menghubungi <span className="text-sky-300">halo@kosmikalabs.id</span>.
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
