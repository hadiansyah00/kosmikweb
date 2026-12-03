import type { Project } from '../types';

export const HERO_ASSETS = {
  deepSpaceBg: '/src/assets/images/hero_deep_space_bg_1796282901801.jpg',
  luminaVioletBackdrop: '/src/assets/images/hero_lumina_violet_backdrop_1796285857184.jpg',
  nebulaRingPlanet: '/src/assets/images/hero_nebula_ring_planet_1796282903863.jpg',
  founderPortrait: '/src/assets/images/hero_founder_portrait_1796282904775.jpg',
} as const;

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'prj-01',
    slug: 'nusantara-orbital-vision',
    title: 'Nusantara Orbital Vision',
    client: 'Konsorsium Pemantauan Maritim & Kehutanan Nasional',
    year: '2026',
    category: 'AI & Machine Learning',
    summary:
      'Pipeline visi komputer berbasis satelit orbit rendah untuk mendeteksi anomali tutupan lahan, titik panas gambut, dan pergerakan kapal ilegal secara hampir real-time di seluruh kepulauan Indonesia.',
    challenge:
      'Citra multispektral dari orbit rendah memiliki ukuran data masif (hingga 4,2 TB per hari) dan sering tertutup awan tropis tebal, sehingga analisis manual membutuhkan waktu lebih dari 48 jam.',
    solution:
      'Kami membangun arsitektur inferensi hibrida menggunakan Vision Transformer ringan yang dikuantisasi ke Rust + ONNX Runtime, lengkap dengan modul rekonstruksi SAR untuk menembus tutupan awan tropis.',
    architectureNotes: [
      'Ingesti aliran data satelit melalui layanan asinkron Rust (Axum & Tokio) dengan antrean backpressure.',
      'Klasifikasi segmentasi semantik 12 kelas geospasial dengan latensi rata-rata 180 ms per ubin 1024x1024 px.',
      'Antarmuka inspeksi peta interaktif berbasis WebGL untuk analis lapangan dengan notifikasi ambang risiko otomatis.',
    ],
    techStack: ['Rust (Axum)', 'PyTorch', 'ONNX Runtime', 'TypeScript', 'PostGIS', 'WebGL'],
    metrics: [
      { label: 'Waktu Deteksi Titik Panas', value: '14', unit: 'menit' },
      { label: 'Akurasi Segmentasi F1', value: '96.4', unit: '%' },
      { label: 'Volume Citra Harian', value: '4.2', unit: 'TB/hari' },
    ],
    coverImage: '/src/assets/images/project_ai_satellite_1796282904177.jpg',
    coverVariant: 'satellite',
    featured: true,
  },
  {
    id: 'prj-02',
    slug: 'merdeka-sovereign-compute-mesh',
    title: 'Merdeka Sovereign Compute Mesh',
    client: 'Pusat Komputasi Riset & Energi Terbarukan',
    year: '2026',
    category: 'Sistem Informasi & IoT',
    summary:
      'Platform orkestrasi klaster GPU berdaulat dan telemetri efisiensi termal ruang server yang menekan konsumsi daya pendinginan pusat data hingga 28,6% melalui penjadwalan beban kerja adaptif.',
    challenge:
      'Lonjakan pelatihan model bahasa berskala besar memicu ketidakseimbangan termal antar rak server dan pemborosan energi listrik pada jam beban puncak.',
    solution:
      'Kami merancang sistem telemetri sensor IoT berfrekuensi 5 Hz yang terhubung langsung dengan penjadwal beban kerja prediktif, memindahkan inferensi ke rak bersuhu lebih rendah tanpa memutus sesi aktif.',
    architectureNotes: [
      'Pengumpulan data 1.840 sensor termal & daya menggunakan broker MQTT terenkripsi ke basis data deret waktu.',
      'Model peramalan beban termal 30 menit ke depan untuk mengoptimalkan kecepatan kipas dan aliran pendingin cair.',
      'Dasbor operasional operator pusat data dengan ekspor laporan audit energi bulanan ISO 50001.',
    ],
    techStack: ['Rust', 'TimescaleDB', 'MQTT', 'React', 'TypeScript', 'Kubernetes'],
    metrics: [
      { label: 'Penghematan Daya Pendinginan', value: '28.6', unit: '%' },
      { label: 'Sensor Aktif Terpantau', value: '1.840', unit: 'node' },
      { label: 'Ketersediaan Sistem Tahunan', value: '99.98', unit: '%' },
    ],
    coverImage: '/src/assets/images/project_smart_grid_1796282907264.jpg',
    coverVariant: 'datacenter',
    featured: true,
  },
  {
    id: 'prj-03',
    slug: 'aksara-clinical-rag',
    title: 'Aksara Clinical RAG Engine',
    client: 'Jaringan Rumah Sakit Rujukan Nasional',
    year: '2025',
    category: 'AI & Machine Learning',
    summary:
      'Asisten pencarian literatur medis dan protokol klinis berbasis Retrieval-Augmented Generation (RAG) yang beroperasi sepenuhnya secara on-premise untuk menjaga kerahasiaan rekam medis pasien.',
    challenge:
      'Dokter spesialis membutuhkan akses cepat ke ribuan halaman pedoman klinis nasional dan jurnal terbaru tanpa risiko kebocoran data pasien ke layanan cloud publik.',
    solution:
      'Membangun mesin pencarian vektor hibrida (BM25 + dense embeddings) dengan sitasi halaman otomatis di setiap jawaban serta verifikasi ketepatan dosis berbasis aturan deterministik.',
    architectureNotes: [
      'Indeksasi 185.000 dokumen protokol klinis dengan pembaruan inkremental harian.',
      'Setiap ringkasan menyertakan tautan paragraf sumber asli guna menghilangkan halusinasi klinis.',
      'Audit trail penuh untuk setiap kueri guna memenuhi kepatuhan perlindungan data pribadi kesehatan.',
    ],
    techStack: ['TypeScript', 'Rust (Axum)', 'Qdrant', 'Llama.cpp', 'PostgreSQL'],
    metrics: [
      { label: 'Kecepatan Pencarian Protokol', value: '0.42', unit: 'detik' },
      { label: 'Tingkat Sitasi Terverifikasi', value: '99.1', unit: '%' },
      { label: 'Dokumen Klinis Terindeks', value: '185K', unit: 'berkas' },
    ],
    coverVariant: 'neural-mesh',
    featured: true,
  },
  {
    id: 'prj-04',
    slug: 'khatulistiwa-web-telemetry',
    title: 'Khatulistiwa Web Telemetry Portal',
    client: 'Direktorat Operasi Jaringan Listrik Regional',
    year: '2025',
    category: 'Aplikasi Web',
    summary:
      'Aplikasi web pemantauan gardu induk dan distribusi beban energi berlatensi sub-detik dengan visualisasi topologi jaringan interaktif untuk 340+ gardu regional.',
    challenge:
      'Aplikasi pemantauan lama sering mengalami pembekuan antarmuka saat terjadi gangguan berantai yang memicu ribuan peristiwa peringatan secara serentak.',
    solution:
      'Kami menulis ulang antarmuka menggunakan pipeline streaming biner dan teknik virtualisasi daftar yang mempertahankan kelancaran 60 FPS bahkan saat 10.000 pesan peristiwa masuk per detik.',
    architectureNotes: [
      'Streaming pembaruan status gardu melalui WebSocket terkompresi dengan pemulihan koneksi otomatis.',
      'Sistem agregasi akar masalah (root-cause grouping) yang meringkas alarm berantai menjadi satu insiden prioritas.',
      'Mode kontras tinggi khusus ruang kendali operasi 24 jam.',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Rust'],
    metrics: [
      { label: 'Gardu Induk Terhubung', value: '348', unit: 'lokasi' },
      { label: 'Latensi Pembaruan UI', value: '65', unit: 'ms' },
      { label: 'Penurunan Alarm Palsu', value: '61', unit: '%' },
    ],
    coverVariant: 'web-platform',
    featured: false,
  },
  {
    id: 'prj-05',
    slug: 'samudra-autonomous-buoy',
    title: 'Samudra Autonomous Buoy Network',
    client: 'Balai Riset Oseanografi & Mitigasi Pesisir',
    year: '2025',
    category: 'Sistem Informasi & IoT',
    summary:
      'Sistem informasi dan jaringan pelampung sensor pesisir bertenaga surya untuk pengukuran tinggi gelombang, salinitas, dan deteksi dini anomali permukaan laut.',
    challenge:
      'Konektivitas seluler di perairan terbuka sangat terbatas sehingga perangkat pelampung memerlukan protokol transmisi hemat daya dan kompresi data di tepi (edge).',
    solution:
      'Mengembangkan firmware Rust embedded dengan kompresi delta dan transmisi satelit paket ringkas, dipadukan dengan portal web publik yang menyajikan data oseanografi terbuka.',
    architectureNotes: [
      'Daya tahan operasi mandiri 18 bulan menggunakan panel surya mikro dan tidur dalam (deep-sleep) adaptif.',
      'Validasi kalibrasi sensor otomatis di sisi server sebelum data dipublikasikan ke portal peneliti.',
      'API terbuka berformat JSON dan GeoJSON untuk kolaborasi universitas.',
    ],
    techStack: ['Embedded Rust', 'LoRaWAN', 'Axum API', 'React', 'Leaflet'],
    metrics: [
      { label: 'Unit Pelampung Aktif', value: '74', unit: 'titik' },
      { label: 'Efisiensi Paket Data', value: '82', unit: '%' },
      { label: 'Otonomi Daya Mandiri', value: '18', unit: 'bulan' },
    ],
    coverVariant: 'iot-grid',
    featured: false,
  },
  {
    id: 'prj-06',
    slug: 'cakrawala-editorial-cms',
    title: 'Cakrawala Headless Editorial Suite',
    client: 'Media Sains & Teknologi Asia Tenggara',
    year: '2026',
    category: 'Aplikasi Web',
    summary:
      'Platform penerbitan digital berkecepatan tinggi dengan arsitektur editorial terstruktur, optimasi Core Web Vitals, serta integrasi penempatan iklan non-intrusif sesuai standar penerbit global.',
    challenge:
      'Penerbit berita teknologi mengalami penurunan retensi pembaca mobile karena halaman artikel lambat dimuat dan pergeseran tata letak (CLS) akibat skrip pihak ketiga.',
    solution:
      'Merancang front-end modular dengan reservasi dimensi slot iklan deterministik, daftar isi otomatis, serta pemuatan gambar adaptif yang mengangkat skor performa ke zona hijau.',
    architectureNotes: [
      'Reservasi tinggi minimum pada setiap slot iklan untuk mencapai Cumulative Layout Shift (CLS) < 0.02.',
      'Mesin pencarian artikel instan dengan penandaan kata kunci dan penyaringan lintas kategori.',
      'Kesiapan integrasi penuh terhadap backend REST Rust Axum melalui lapisan abstraksi layanan.',
    ],
    techStack: ['TypeScript', 'React', 'Tailwind CSS', 'Rust (Axum)', 'PostgreSQL'],
    metrics: [
      { label: 'Skor Performa Mobile', value: '98', unit: '/100' },
      { label: 'Cumulative Layout Shift', value: '0.01', unit: 'CLS' },
      { label: 'Pertumbuhan Waktu Baca', value: '+44', unit: '%' },
    ],
    coverVariant: 'telemetry',
    featured: false,
  },
];
