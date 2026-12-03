import type { Article } from '../types';

export const MOCK_ARTICLES: Article[] = [
  // ======================== BERITA TEKNOLOGI (NEWS) ========================
  {
    id: 'news-01',
    slug: 'komputasi-kuantum-koreksi-galat-2026',
    type: 'news',
    title: 'Terobosan Koreksi Galat Komputasi Kuantum: Menuju Qubit Logis Stabil untuk Simulasi Material',
    excerpt:
      'Laboratorium fisika terapan di seluruh dunia mencatat penurunan laju galat qubit logis di bawah ambang kritis, membuka peluang nyata untuk simulasi baterai solid-state dan katalis bersih.',
    category: 'Komputasi Kuantum',
    author: {
      name: 'Dr. Raka Pradipta',
      role: 'Principal AI Architect',
    },
    publishedAt: '2026-11-28',
    readTimeMinutes: 6,
    coverImage: '/src/assets/images/article_quantum_ai_1796282907472.jpg',
    coverVariant: 'quantum',
    sections: [
      {
        id: 'ambang-koreksi-galat',
        heading: 'Mengapa Ambang Koreksi Galat Menjadi Titik Balik',
        paragraphs: [
          'Selama lebih dari dua dekade, hambatan utama prosesor kuantum bukanlah sekadar menambah jumlah qubit fisik, melainkan menjaga koherensi informasi kuantum dari gangguan termal dan elektromagnetik lingkungan. Satu kesalahan kecil saja dapat merusak seluruh hasil komputasi dalam hitungan mikrodetik.',
          'Serangkaian publikasi eksperimental terbaru menunjukkan bahwa arsitektur kode permukaan (surface code) generasi baru berhasil menekan laju galat secara eksponensial setiap kali ukuran kisi qubit fisik diperbesar. Untuk pertama kalinya, menambah qubit justru membuat sistem jauh lebih andal, bukan semakin bising.',
        ],
        keyTakeaway:
          'Penurunan galat di bawah ambang kritis (below-threshold error correction) mengubah komputasi kuantum dari eksperimen laboratorium menjadi persoalan rekayasa skala.',
      },
      {
        id: 'dampak-simulasi-ai-material',
        heading: 'Dampak Langsung pada Riset Material dan AI Ilmiah',
        paragraphs: [
          'Dalam jangka menengah, kombinasi akselerator AI klasik dan koprosesor kuantum berdaya tahan galat akan memfokuskan komputasi pada simulasi struktur molekul kompleks. Bidang ini sebelumnya membutuhkan perkiraan kasar pada superkomputer konvensional karena pertumbuhan eksponensial interaksi elektron.',
          'Industri energi bersih di Asia Tenggara memantau perkembangan ini secara erat, khususnya untuk penemuan elektrolit padat berbiaya rendah dan membran penangkap karbon yang lebih efisien pada suhu tropis.',
        ],
      },
      {
        id: 'kesiapan-infrastruktur-lokal',
        heading: 'Kesiapan Ekosistem Rekayasa dan Keamanan Kriptografi',
        paragraphs: [
          'Di sisi perangkat lunak, organisasi infrastruktur vital mulai mempercepat transisi menuju algoritma kriptografi pasca-kuantum (Post-Quantum Cryptography) sesuai standar NIST terbaru. Langkah antisipatif ini penting untuk mencegah ancaman "panen sekarang, dekripsi nanti" terhadap arsip data sensitif.',
          'Para insinyur sistem disarankan mulai mengaudit dependensi TLS dan pustaka tanda tangan digital pada layanan backend mereka agar migrasi berjalan bertahap tanpa gangguan operasional.',
        ],
      },
    ],
  },
  {
    id: 'news-02',
    slug: 'arsitektur-edge-ai-satelit-orbit-rendah',
    type: 'news',
    title: 'Inferensi Edge AI di Orbit Rendah: Memproses Citra Bumi Langsung di Atas Satelit',
    excerpt:
      'Alih-alih mengirim terabita citra mentah ke stasiun bumi, konstelasi satelit generasi terbaru kini menjalankan model visi komputer langsung di prosesor tahan radiasi.',
    category: 'Teknologi Antariksa',
    author: {
      name: 'Nadia Kartika',
      role: 'Lead Aerospace Systems Writer',
    },
    publishedAt: '2026-11-22',
    readTimeMinutes: 5,
    coverImage: '/src/assets/images/project_ai_satellite_1796282904177.jpg',
    coverVariant: 'satellite',
    sections: [
      {
        id: 'keterbatasan-downlink',
        heading: 'Kemacetan Pita Lebar Downlink Satelit Konvensional',
        paragraphs: [
          'Satelit observasi Bumi modern menghasilkan data sensor optik dan radar jauh lebih cepat dibandingkan kapasitas tautan radio yang tersedia saat melintasi stasiun bumi. Lebih dari 65 persen citra optik di wilayah ekuator sebenarnya tertutup awan pekat dan tidak berguna untuk pemetaan permukaan.',
          'Dengan menempatkan unit akselerasi neural hemat daya (kurang dari 15 Watt) langsung di dalam muatan satelit, sistem dapat menyaring citra berawan dan langsung mengidentifikasi anomali kritis sebelum data dikirim turun.',
        ],
      },
      {
        id: 'efisiensi-mitigasi-bencana',
        heading: 'Memangkas Latensi Peringatan Dini Bencana',
        paragraphs: [
          'Ketika deteksi awal titik api hutan atau tumpahan minyak laut dilakukan langsung di orbit, satelit hanya perlu mengirimkan paket koordinat vektor berukuran beberapa kilobita melalui jaringan relai antarsatelit. Hasilnya, tim tanggap darurat menerima peringatan dalam hitungan menit, bukan keesokan harinya.',
        ],
        keyTakeaway:
          'Pemrosesan onboard mengurangi volume transmisi data mentah hingga 78% sekaligus mempercepat waktu respons mitigasi bencana di wilayah kepulauan.',
      },
      {
        id: 'peran-rust-embedded',
        heading: 'Adopsi Bahasa Pemrograman Aman Memori di Sistem Kritis',
        paragraphs: [
          'Keandalan perangkat lunak di luar angkasa tidak menoleransi kebocoran memori atau crash tak terduga. Banyak pengembang avionik dan subsistem muatan kini mengadopsi Rust tanpa runtime berat (no_std) guna menjamin keamanan memori pada waktu kompilasi.',
        ],
      },
    ],
  },
  {
    id: 'news-03',
    slug: 'efisiensi-energi-pusat-data-ai-berdaulat',
    type: 'news',
    title: 'Standar Baru Pusat Data AI Berdaulat: Pendinginan Cair dan Penjadwalan Beban Adaptif',
    excerpt:
      'Kepadatan rak komputasi GPU yang menembus 100 kW mendorong operator pusat data beralih ke pendinginan cair langsung ke chip dan sistem telemetri prediktif.',
    category: 'Infrastruktur & Cloud',
    author: {
      name: 'Bima Wijaya',
      role: 'Infrastructure Editor',
    },
    publishedAt: '2026-11-15',
    readTimeMinutes: 5,
    coverImage: '/src/assets/images/project_smart_grid_1796282907264.jpg',
    coverVariant: 'datacenter',
    sections: [
      {
        id: 'batas-pendinginan-udara',
        heading: 'Melampaui Batas Fisik Pendinginan Udara',
        paragraphs: [
          'Klaster pelatihan dan inferensi kecerdasan buatan modern menempatkan ratusan akselerator berdaya tinggi dalam jarak sangat rapat. Sistem pendingin udara tradisional kesulitan membuang panas secara merata ketika daya per rak melampaui 40 kW, yang berdampak pada tingginya rasio Power Usage Effectiveness (PUE).',
          'Pendinginan cair direct-to-chip menawarkan kapasitas pemindahan panas hingga ribuan kali lebih efektif per satuan volume dibandingkan udara, memungkinkan fasilitas beroperasi dengan PUE mendekati 1,12 bahkan di iklim tropis lembap.',
        ],
      },
      {
        id: 'penjadwalan-berbasis-karbon',
        heading: 'Orkestrasi Beban Kerja yang Sadar Energi',
        paragraphs: [
          'Selain perangkat keras pendingin, lapisan perangkat lunak penjadwalan memainkan peran strategis. Tugas pelatihan non-interaktif dijadwalkan secara dinamis mengikuti ketersediaan pasokan energi terbarukan di jaringan listrik lokal, mengurangi biaya operasional sekaligus jejak karbon.',
        ],
        keyTakeaway:
          'Kombinasi direct-to-chip liquid cooling dan orkestrasi telemetri mampu menekan konsumsi listrik pendinginan lebih dari 25 persen.',
      },
      {
        id: 'implikasi-kedaulatan-data',
        heading: 'Kedaulatan Data untuk Sektor Finansial dan Kesehatan',
        paragraphs: [
          'Pembangunan fasilitas komputasi AI berdaulat di dalam negeri memastikan institusi kesehatan, perbankan, dan pemerintahan dapat melatih model domain khusus tanpa memindahkan data warga melintasi batas yurisdiksi.',
        ],
      },
    ],
  },

  // ======================== EDUKASI & TUTORIAL (EDUCATION) ========================
  {
    id: 'edu-01',
    slug: 'membangun-rest-api-rust-axum-siap-produksi',
    type: 'education',
    title: 'Membangun REST API Berkinerja Tinggi dengan Rust (Axum) untuk Frontend Modern',
    excerpt:
      'Panduan praktis merancang kontrak API RESTful menggunakan Rust, Axum, Serde, dan Tokio lengkap dengan konfigurasi CORS serta skema JSON yang selaras dengan TypeScript.',
    category: 'Backend & Rust',
    level: 'Menengah',
    author: {
      name: 'Dr. Raka Pradipta',
      role: 'Principal AI Architect',
    },
    publishedAt: '2026-11-26',
    readTimeMinutes: 9,
    coverVariant: 'rust-axum',
    sections: [
      {
        id: 'mengapa-axum-untuk-frontend',
        heading: 'Mengapa Memilih Rust & Axum sebagai Backend Pendamping',
        paragraphs: [
          'Axum merupakan framework web modular di atas ekosistem Tokio dan Hyper yang menonjolkan ergonomika tipe data (type safety) tanpa mengorbankan kecepatan eksekusi. Bagi tim yang mengembangkan frontend TypeScript modern, jaminan skema serialisasi Serde meminimalkan ketidaksinkronan kontrak data.',
          'Dengan pola Frontend-Driven Development, antarmuka pengguna dapat dibangun lebih dahulu memakai lapisan abstraksi api.ts berbasis data tiruan, lalu disambungkan ke endpoint /api/v1 milik Axum hanya dengan mengubah variabel lingkungan.',
        ],
      },
      {
        id: 'struktur-router-axum',
        heading: 'Menyusun Router, State Bersama, dan Handler JSON',
        paragraphs: [
          'Berikut adalah contoh struktur dasar server Axum yang melayani endpoint /api/v1/projects dan /api/v1/contact dengan header CORS aman agar dapat diakses langsung oleh aplikasi frontend.',
        ],
        codeBlock: {
          language: 'rust',
          filename: 'src/main.rs',
          code: `use axum::{
    extract::State,
    http::{HeaderValue, Method, StatusCode},
    routing::{get, post},
    Json, Router,
};
use serde::{Deserialize, Serialize};
use std::sync::Arc;
use tower_http::cors::CorsLayer;

#[derive(Clone, Serialize)]
struct ProjectDto {
    id: String,
    slug: String,
    title: String,
    category: String,
}

#[derive(Deserialize)]
struct ContactPayload {
    name: String,
    email: String,
    message: String,
}

struct AppState {
    projects: Vec<ProjectDto>,
}

async fn list_projects(State(state): State<Arc<AppState>>) -> Json<Vec<ProjectDto>> {
    Json(state.projects.clone())
}

async fn submit_contact(Json(payload): Json<ContactPayload>) -> (StatusCode, Json<serde_json::Value>) {
    tracing::info!("Pesan baru dari {} <{}>", payload.name, payload.email);
    (
        StatusCode::ACCEPTED,
        Json(serde_json::json!({
            "status": "accepted",
            "message": "Pesan Anda telah diterima oleh layanan Rust Axum."
        })),
    )
}

#[tokio::main]
async fn main() {
    let state = Arc::new(AppState { projects: vec![] });
    let cors = CorsLayer::new()
        .allow_origin("http://localhost:3000".parse::<HeaderValue>().unwrap())
        .allow_methods([Method::GET, Method::POST]);

    let app = Router::new()
        .route("/api/v1/projects", get(list_projects))
        .route("/api/v1/contact", post(submit_contact))
        .layer(cors)
        .with_state(state);

    let listener = tokio::net::TcpListener::bind("127.0.0.1:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}`,
        },
      },
      {
        id: 'menyambungkan-lapisan-api-frontend',
        heading: 'Transisi Mulus dari Mock Data ke Endpoint Rust',
        paragraphs: [
          'Kunci agar komponen UI tidak perlu diubah saat backend selesai adalah membungkus seluruh permintaan jaringan dalam satu modul layanan (src/services/api.ts). Pastikan fungsi-fungsi tersebut mengembalikan Promise bertipe kuat yang identik baik saat mode mock aktif maupun saat melakukan fetch ke server Rust.',
        ],
        keyTakeaway:
          'Pisahkan kontrak tipe data (src/types/index.ts) dari sumber datanya agar tim frontend dan backend Rust dapat bekerja paralel tanpa saling menunggu.',
      },
    ],
  },
  {
    id: 'edu-02',
    slug: 'arsitektur-rag-ai-produksi-typescript',
    type: 'education',
    title: 'Merancang Pipeline Retrieval-Augmented Generation (RAG) yang Akurat dan Terukur',
    excerpt:
      'Pelajari strategi pemotongan dokumen (semantic chunking), pencarian hibrida BM25 + vektor, serta teknik evaluasi sitasi agar sistem AI berbasis dokumen bebas halusinasi.',
    category: 'Kecerdasan Buatan',
    level: 'Lanjutan',
    author: {
      name: 'Siti Rahmawati',
      role: 'Senior Machine Learning Engineer',
    },
    publishedAt: '2026-11-19',
    readTimeMinutes: 8,
    coverVariant: 'llm-rag',
    sections: [
      {
        id: 'tantangan-chunking-dokumen',
        heading: 'Kesalahan Umum dalam Pemotongan Dokumen (Chunking)',
        paragraphs: [
          'Banyak implementasi RAG awal hanya memotong teks secara kaku setiap 500 karakter. Pendekatan ini kerap membelah tabel teknis, rumus, atau konteks penting di tengah kalimat sehingga pencarian vektor gagal menemukan potongan yang relevan.',
          'Praktik terbaik modern menggunakan pemotongan sadar struktur (heading-aware chunking) dengan tumpang tindih terukur sebesar 10 hingga 15 persen, sembari menyertakan metadata judul dokumen dan bagian pada setiap potongan.',
        ],
      },
      {
        id: 'pencarian-hibrida-rrf',
        heading: 'Menggabungkan Pencarian Kata Kunci dan Vektor dengan RRF',
        paragraphs: [
          'Pencarian vektor unggul dalam memahami makna semantik, tetapi sering lemah pada kode produk, singkatan teknis, atau nomor pasal hukum. Menggabungkan skor BM25 dan cosine similarity menggunakan Reciprocal Rank Fusion (RRF) memberikan peningkatan presisi yang konsisten.',
        ],
        codeBlock: {
          language: 'typescript',
          filename: 'src/rag/hybridRank.ts',
          code: `export interface RankedDoc {
  id: string;
  title: string;
  score: number;
}

/**
 * Reciprocal Rank Fusion (RRF) untuk menggabungkan hasil BM25 dan Vector Search.
 */
export function reciprocalRankFusion(
  lexicalRanking: string[],
  vectorRanking: string[],
  k = 60
): Array<{ id: string; fusedScore: number }> {
  const scores = new Map<string, number>();

  const applyList = (list: string[]) => {
    list.forEach((docId, index) => {
      const rank = index + 1;
      const contribution = 1 / (k + rank);
      scores.set(docId, (scores.get(docId) ?? 0) + contribution);
    });
  };

  applyList(lexicalRanking);
  applyList(vectorRanking);

  return Array.from(scores.entries())
    .map(([id, fusedScore]) => ({ id, fusedScore }))
    .sort((a, b) => b.fusedScore - a.fusedScore);
}`,
        },
      },
      {
        id: 'evaluasi-berbasis-sitasi',
        heading: 'Mengukur Ketepatan Jawaban dengan Metrik Faithfulness',
        paragraphs: [
          'Sebelum membawa sistem RAG ke lingkungan produksi, bangun dataset evaluasi berisi minimal 100 pertanyaan nyata beserta potongan referensi benarnya. Ukur recall@5 pada tahap retrieval terlebih dahulu—karena model bahasa terbaik sekalipun tidak dapat menjawab akurat jika konteks sumber gagal ditemukan.',
        ],
        keyTakeaway:
          'Peningkatan terbesar kualitas RAG hampir selalu berasal dari perbaikan tahap retrieval dan kualitas chunking, bukan sekadar mengganti model LLM yang lebih besar.',
      },
    ],
  },
  {
    id: 'edu-03',
    slug: 'optimasi-threejs-paralaks-gsap-60fps',
    type: 'education',
    title: 'Optimasi Adegan Three.js dan Paralaks 3D GSAP agar Tetap Halus di Semua Perangkat',
    excerpt:
      'Cara menggabungkan ribuan partikel WebGL dengan lapisan paralaks 4-sumbu, penguncian animasi pembuka GSAP, serta deteksi akselerasi perangkat demi kelancaran 60 FPS.',
    category: 'Grafika Web & Frontend',
    level: 'Dasar',
    author: {
      name: 'Fajar Nugroho',
      role: 'Creative Frontend Engineer',
    },
    publishedAt: '2026-11-10',
    readTimeMinutes: 7,
    coverVariant: 'threejs-webgl',
    sections: [
      {
        id: 'prinsip-kompositor-paralaks',
        heading: 'Mengapa Paralaks Harus Menggunakan Transformasi GPU',
        paragraphs: [
          'Mengubah properti geometri tata letak seperti top, left, atau margin saat kursor bergerak memaksa browser menghitung ulang tata letak (reflow) pada setiap frame. Akibatnya, animasi terasa tersendat terutama pada layar beresolusi tinggi.',
          'Dengan membatasi animasi hanya pada properti transform (translateX, translateY, translateZ, rotateY) dan perspective, seluruh pergeseran lapisan dikerjakan oleh kompositor GPU secara terpisah dari alur tata letak utama.',
        ],
      },
      {
        id: 'matematika-paralaks-4-sumbu',
        heading: 'Implementasi Transformasi 4-Sumbu dan Penguncian Timeline GSAP',
        paragraphs: [
          'Untuk menghindari konflik antara animasi pembuka halaman dan pergerakan kursor pengguna, kita memeriksa status timeline.isActive() milik GSAP sebelum menerapkan transformasi paralaks mouse.',
        ],
        codeBlock: {
          language: 'typescript',
          filename: 'src/utils/parallax.ts',
          code: `export interface ParallaxLayerConfig {
  speedX: number;
  speedY: number;
  speedZ: number;
  rotation: number;
  distance: number;
}

export function buildLayerTransform(
  offsetX: number,
  offsetY: number,
  rotateDegree: number,
  cfg: ParallaxLayerConfig
): string {
  const tx = (-offsetX * cfg.speedX).toFixed(2);
  const ty = (offsetY * cfg.speedY).toFixed(2);
  const tz = (Math.abs(offsetX) * cfg.speedZ * 0.25).toFixed(2);
  const ry = (rotateDegree * cfg.rotation).toFixed(3);

  return \`perspective(2300px) translateZ(\${tz}px) rotateY(\${ry}deg) translateX(\${tx}px) translateY(\${ty}px)\`;
}`,
        },
      },
      {
        id: 'aksesibilitas-toggle-3d',
        heading: 'Aksesibilitas: Menghormati prefers-reduced-motion dan Toggle 3D',
        paragraphs: [
          'Tidak semua pengunjung merasa nyaman dengan gerak paralaks intensif, dan pengguna perangkat seluler berdaya baterai rendah sering lebih menyukai tampilan statis yang hemat daya. Selalu sediakan tombol pengalih 3D Aktif / 3D Nonaktif yang jelas serta periksa media query prefers-reduced-motion secara bawaan.',
        ],
        keyTakeaway:
          'Efek 3D yang luar biasa selalu memberi kendali kepada pengguna: muat WebGL secara terisolasi, bersihkan buffer saat unmount, dan sediakan opsi mematikan efek gerak.',
      },
    ],
  },
];
