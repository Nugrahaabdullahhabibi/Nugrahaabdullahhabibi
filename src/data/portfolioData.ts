export type ProjectCategory = 'all' | 'web-app' | 'data';

export interface PortfolioItem {
  id: string;
  index: number;
  title: string;
  shortSubtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  kind: 'featured' | 'selected' | 'experiment';
  year: string;
  summary: string;
  fullStory: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  sourceLabel: string;
  imageUrl: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
  imageSurface?: string;
  hideImageScrim?: boolean;
  locationOrContext?: string;
}

export interface TechNodeItem {
  id: string;
  name: string;
  subtitle: string;
  side: 'left' | 'right' | 'leadership';
  focus: string;
}

export interface EducationStep {
  index: number;
  period: string;
  title: string;
  institution: string;
  detail: string;
}

export interface OrganizationPhoto {
  url: string;
  alt: string;
  caption: string;
  variant: 'osis' | 'pramuka' | 'raimuna';
}

export interface OrganizationItem {
  index: number;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights: string[];
  photos?: OrganizationPhoto[];
}

export interface ContactSlot {
  id: 'github' | 'email' | 'whatsapp' | 'instagram';
  label: string;
  value: string;
  href?: string;
  isPlaceholder: boolean;
  copyHint: string;
  templateToCopy: string;
}

export interface HeroStatItem {
  id: string;
  start: number;
  target: number;
  suffix: string;
  label: string;
}

export const HERO_STATS: HeroStatItem[] = [
  { id: 'projects', start: 0, target: 3, suffix: '+', label: 'Proyek Aktif' },
  { id: 'realtime', start: 0, target: 100, suffix: '%', label: 'Real-Time Apps' },
  { id: 'year', start: 2020, target: 2026, suffix: '', label: 'D3 Teknik Komputer' },
];

export const PROFILE = {
  name: 'Nugraha Abdullah Habibi',
  firstName: 'NUGRAHA',
  middleName: 'ABDULLAH',
  lastName: 'HABIBI',
  shortBrand: 'Nugraha Abdullah Habibi',
  greeting: 'halo, saya',
  rolePrefix: 'Mahasiswa',
  roleHighlight: 'D3 Teknik Komputer',
  role: 'Computer Engineering Student & Web Builder',
  institution: 'Politeknik Sukabumi',
  program: 'D3 Teknik Komputer',
  location: 'Desa Parungseah, Sukabumi',
  shortLocation: 'Sukabumi, ID',
  availability: 'Available for Projects & Collaboration',
  heroDescription:
    'Mahasiswa D3 Teknik Komputer di Politeknik Sukabumi yang fokus merancang dan membangun aplikasi web interaktif, Progressive Web Apps (PWA), serta sistem informasi real-time yang siap digunakan langsung.',
  githubUrl: 'https://github.com/Nugrahaabdullahhabibi',
  email: 'habibi4656@gmail.com',
  whatsapp: '+62 857-9391-8136',
  instagram: '@Bobyzlxxy_',
  portraitImageUrl: '/assets/aistudio/7d1da52a-ee49-4595-a70f-f957f335f903_f486b149.jpg',
  portraitImageAlt:
    'Potret editorial monokrom Nugraha Abdullah Habibi mengenakan jas almamater dan dasi',
  heroImageUrl: '/src/assets/images/hero_workspace_editorial_1798355274956.jpg',
  heroImageAlt:
    'Suasana meja kerja minimalis Nugraha dengan laptop layar gelap dan aksen cahaya hijau lembut di sore hari',
  aboutParagraphs: [
    'Mahasiswa D3 Teknik Komputer di Politeknik Sukabumi dengan minat kuat pada teknologi, pengembangan sistem, dan kepemimpinan. Pernah memimpin OSIS (2023–2024) dan terlibat dalam riset serta perencanaan program sebagai Litbang Pramuka. Terbiasa memimpin tim, mengelola organisasi, berkomunikasi, memecahkan masalah, dan mengatur waktu untuk menciptakan produk digital yang fungsional.',
  ],
  aboutPillars: ['Tech & Systems', 'Leadership & Strategy', 'Problem Solving'],
};

export const EDUCATION_JOURNEY: EducationStep[] = [
  {
    index: 1,
    period: '2026 – Sekarang',
    title: 'Politeknik Sukabumi',
    institution: 'D3 Teknik Komputer',
    detail:
      'Mempelajari fondasi pemrograman, pengembangan sistem web, basis data, dan pengolahan data terstruktur.',
  },
  {
    index: 2,
    period: '2022 – 2025',
    title: 'MAN 1 Kota Sukabumi',
    institution: 'Madrasah Aliyah Negeri',
    detail:
      'Aktif dalam kegiatan akademik serta memimpin organisasi siswa sebagai Ketua OSIS dan Litbang Pramuka.',
  },
  {
    index: 3,
    period: '2019 – 2022',
    title: 'SMP ITECH Pasim Arrayan',
    institution: 'Sekolah Menengah Pertama',
    detail:
      'Membangun ketertarikan awal terhadap teknologi informasi, kolaborasi tim, dan disiplin belajar.',
  },
  {
    index: 4,
    period: '2013 – 2019',
    title: 'MI Nyangsang',
    institution: 'Madrasah Ibtidaiyah',
    detail:
      'Pendidikan dasar tempat menumbuhkan rasa ingin tahu, kemandirian, dan karakter kepemimpinan sejak dini.',
  },
];

export const ORGANIZATION_EXPERIENCES: OrganizationItem[] = [
  {
    index: 1,
    role: 'Ketua OSIS',
    organization: 'Organisasi Siswa Intra Sekolah',
    period: '2023–2024',
    description:
      'Memimpin dan mengoordinasikan seluruh pengurus dalam merencanakan serta menjalankan program kerja sekolah, mengawasi kerja sama antar-divisi, mengelola event tingkat sekolah hingga nasional, serta mengembangkan kepemimpinan, manajemen konflik, delegasi tugas, dan komunikasi strategis.',
    highlights: [
      'Event sekolah hingga nasional',
      'Koordinasi antar-divisi & delegasi tugas',
      'Manajemen konflik & komunikasi strategis',
    ],
    photos: [
      {
        url: '/assets/aistudio/b6a267be-28c1-445b-afef-6cc3a7133426_0b35ac1e.jpg',
        alt: 'Dokumentasi Nugraha Abdullah Habibi sebagai Ketua OSIS sedang berpidato di podium dengan mikrofon',
        caption: 'Sambutan di podium sebagai Ketua OSIS',
        variant: 'osis',
      },
    ],
  },
  {
    index: 2,
    role: 'Anggota Pengurus Pramuka',
    organization: 'Litbang & Sarana Prasarana Pramuka',
    period: 'Aktif Organisasi',
    description:
      'Mengelola logistik, inventaris, serta sarana dan prasarana kegiatan; mendelegasikan kesiapan teknis di setiap program kerja dan perkemahan; ikut serta dalam Raimuna Daerah Jawa Barat XIV tingkat provinsi; serta aktif dalam pembinaan melalui Saka Amal Bakti.',
    highlights: [
      'Raimuna Daerah Jawa Barat XIV',
      'Pembinaan Saka Amal Bakti',
      'Logistik, inventaris & kesiapan teknis',
    ],
    photos: [
      {
        url: '/assets/aistudio/b83ed083-b54b-444b-ab53-6ba8d850c380_59c5693c.jpg',
        alt: 'Foto bersama jajaran pembina dan anggota pengurus Pramuka MAN 1 Kota Sukabumi',
        caption: 'Dokumentasi bersama pembina & pengurus Pramuka',
        variant: 'pramuka',
      },
      {
        url: '/assets/aistudio/a48f43c9-b0e8-417b-8c46-dfa92ec732d0_7b81f0bc.jpg',
        alt: 'Dokumentasi Nugraha Abdullah Habibi saat kegiatan perkemahan Raimuna Daerah Jawa Barat XIV dengan latar tenda dan pegunungan',
        caption: 'Kegiatan perkemahan Raimuna Daerah Jawa Barat XIV',
        variant: 'raimuna',
      },
    ],
  },
];

export const TECH_NODES: TechNodeItem[] = [
  {
    id: 'web-dev',
    name: 'Web Development',
    subtitle: 'Modern Frontend',
    side: 'left',
    focus: 'Antarmuka responsif, semantik, dan terstruktur dengan arsitektur web modern.',
  },
  {
    id: 'pwa',
    name: 'Progressive Web Apps',
    subtitle: 'Offline-Ready (PWA)',
    side: 'left',
    focus: 'Dukungan mode offline, instalasi perangkat, dan pengalaman mobile-first yang ringan.',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    subtitle: 'Visual & Interaction',
    side: 'left',
    focus: 'Hierarki tipografi editorial, ritme ruang, animasi halus, dan interaksi intuitif.',
  },
  {
    id: 'data-viz',
    name: 'Data Visualization',
    subtitle: 'Analytics & Charts',
    side: 'left',
    focus: 'Mengubah data mentah nilai dan progres menjadi grafik tren yang jernih dan terstruktur.',
  },
  {
    id: 'sheets-api',
    name: 'Google Sheets API',
    subtitle: 'Real-Time Spreadsheet',
    side: 'right',
    focus: 'Sinkronisasi data operasional dua arah secara real-time tanpa setup server rumit.',
  },
  {
    id: 'role-auth',
    name: 'Role-Based Auth',
    subtitle: 'Portal Akses Terpisah',
    side: 'right',
    focus: 'Pemisahan hak akses aman seperti portal nasabah dan petugas pada Bank Sampah Nyantik.',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    subtitle: 'Version Control',
    side: 'right',
    focus: 'Pengelolaan kode rapi, dokumentasi repositori jelas, dan kolaborasi terbuka.',
  },
  {
    id: 'ai-building',
    name: 'AI-Assisted Building',
    subtitle: 'Rapid Prototyping',
    side: 'right',
    focus: 'Percepatan iterasi dari ide hingga prototipe fungsional yang siap diuji pengguna.',
  },
  {
    id: 'leadership',
    name: 'Kepemimpinan & Manajemen Organisasi',
    subtitle: 'Team Leadership & Coordination',
    side: 'leadership',
    focus:
      'Memimpin tim lintas divisi, mengelola konflik, mendelegasikan tanggung jawab, dan menjaga komunikasi strategis.',
  },
  {
    id: 'project-mgmt',
    name: 'Manajemen Proyek & Perencanaan Strategis',
    subtitle: 'Project Planning & Execution',
    side: 'leadership',
    focus:
      'Merancang program kerja terukur, mengatur waktu dan prioritas, serta memastikan eksekusi tepat sasaran.',
  },
  {
    id: 'logistics',
    name: 'Pengelolaan Logistik & Sarana Prasarana',
    subtitle: 'Resource & Event Logistics',
    side: 'leadership',
    focus:
      'Mengatur inventaris, kesiapan teknis, dan koordinasi sarana prasarana untuk kegiatan sekolah hingga provinsi.',
  },
];

export const SELECTED_WORKS: PortfolioItem[] = [
  {
    id: 'bozzz-heritage',
    index: 1,
    title: 'Bozzz Heritage',
    shortSubtitle: 'Landing Page Katalog & PWA Interaktif',
    category: 'web-app',
    kind: 'featured',
    year: '2026',
    summary:
      'Landing page katalog & PWA interaktif untuk brand minuman modern dengan 6 varian rasa segar, visual produk premium, animasi floating, filter kategori, keranjang pesanan lokal, dan dukungan mode offline.',
    fullStory:
      'Bozzz Heritage dirancang sebagai etalase digital cepat sekaligus aplikasi web progresif (PWA) untuk brand minuman modern. Pengguna dapat menjelajahi enam varian rasa unggulan, menyaring kategori secara instan, menyusun keranjang pesanan secara lokal, dan tetap mengakses katalog meski koneksi internet tidak stabil.',
    highlights: [
      '6 varian rasa segar dengan visual produk berlapis dan animasi floating halus',
      'Filter kategori interaktif dan keranjang pesanan tersimpan di perangkat',
      'Dukungan mode offline (PWA) agar katalog tetap ringan dan siap dibuka kapan saja',
    ],
    tags: ['Web App', 'PWA', 'Interactive UI', 'Animation'],
    githubUrl: 'https://github.com/Nugrahaabdullahhabibi/bozzz-heritage-web',
    sourceLabel: 'GitHub Repository',
    imageUrl: '/assets/aistudio/4915751a-aac5-4f27-a597-ff777a38c4fa_99e33639.jpg',
    imageAlt:
      'Tampilan web katalog Bozzz varian Lychee Rose bernuansa pink-rose modern dengan kaleng di tengah, harga Rp26.000, dan tombol Pesan Sekarang',
    imageFit: 'contain',
    imageSurface: 'bg-[#fcf0f4]',
    hideImageScrim: true,
    locationOrContext: 'Featured Full-Width Showcase',
  },
  {
    id: 'bs-nyantik-web',
    index: 2,
    title: 'Bank Sampah Nyantik',
    shortSubtitle: 'BS Nyantik Web — Tabungan Sampah Real-Time',
    category: 'web-app',
    kind: 'selected',
    year: '2026',
    summary:
      'Sistem informasi tabungan sampah dengan portal login terpisah untuk nasabah dan petugas bank, terintegrasi spreadsheet Google Sheets secara real-time untuk Bank Sampah Nyantik Kp. Nyangsang RT 01 RW 01, Desa Parungseah.',
    fullStory:
      'Dibangun untuk kebutuhan operasional nyata Bank Sampah Nyantik di Kp. Nyangsang RT 01 RW 01, Desa Parungseah. Aplikasi memisahkan akses nasabah dan petugas bank secara rapi serta menyinkronkan data setoran dan saldo langsung dengan Google Sheets agar mudah diaudit tanpa server rumit.',
    highlights: [
      'Portal login berbasis peran terpisah untuk nasabah dan petugas bank sampah',
      'Integrasi real-time dua arah dengan spreadsheet Google Sheets',
      'Pencatatan saldo dan riwayat tabungan sampah terstruktur untuk operasional warga',
    ],
    tags: ['Web App', 'Google Sheets API', 'Real-Time Database', 'Role-Based Auth'],
    githubUrl: 'https://github.com/Nugrahaabdullahhabibi/bs-nyantik-web',
    sourceLabel: 'GitHub Repository',
    imageUrl: '/assets/aistudio/ca30815e-cc47-403c-8204-e52cd6dea312_cfaf7bff.jpg',
    imageAlt:
      'Antarmuka web Bank Sampah Nyantik menampilkan judul Tabungan Sampah Warga & Manajemen Petugas Real-Time, portal login terpisah, dan tabel Daftar Harga Beli Sampah Terkini',
    imageFit: 'contain',
    imageSurface: 'bg-white',
    hideImageScrim: true,
    locationOrContext: 'Kp. Nyangsang RT 01 RW 01, Desa Parungseah',
  },
  {
    id: 'analisis-tryout-skd',
    index: 3,
    title: 'Analisis & Visualisasi Progres Nilai Tryout SKD',
    shortSubtitle: 'Pengolahan Data & Pemantauan Skor',
    category: 'data',
    kind: 'selected',
    year: '2026',
    summary:
      'Proyek pengolahan data dan visualisasi progres nilai tryout SKD untuk memantau perkembangan skor secara jelas dan terstruktur.',
    fullStory:
      'Fokus pada pembacaan pola perkembangan skor secara objektif. Data hasil tryout SKD diolah dan dipetakan dalam grafik terstruktur sehingga tren kenaikan, stabilitas nilai, dan area yang perlu diperkuat dapat langsung terbaca.',
    highlights: [
      'Pengolahan data nilai tryout SKD ke dalam struktur siap analisis',
      'Visualisasi grafik progres skor yang jernih dan mudah dibandingkan',
      'Membantu evaluasi persiapan belajar secara terukur dari waktu ke waktu',
    ],
    tags: ['Data Analysis', 'Data Visualization', 'Progress Tracking'],
    githubUrl:
      'https://github.com/Nugrahaabdullahhabibi/Analisis-visualisasi-progres-nilai-tryout-SKD',
    sourceLabel: 'GitHub Repository',
    imageUrl: '/assets/aistudio/9099e50d-3842-47fd-9802-63b31dc7d9d3_149e34c2.jpg',
    imageAlt:
      'Grafik garis interaktif Progress Nilai TWK, TIU, TKP per Tryout dengan tiga warna garis skor dan garis batas nilai kelulusan',
    imageFit: 'contain',
    imageSurface: 'bg-white',
    hideImageScrim: true,
    locationOrContext: 'Data & Progress Analytics',
  },
];

export const CONTACT_SLOTS: ContactSlot[] = [
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/Nugrahaabdullahhabibi',
    href: 'https://github.com/Nugrahaabdullahhabibi',
    isPlaceholder: false,
    copyHint: 'Salin URL GitHub',
    templateToCopy: 'https://github.com/Nugrahaabdullahhabibi',
  },
  {
    id: 'email',
    label: 'Email',
    value: 'habibi4656@gmail.com',
    href: 'mailto:habibi4656@gmail.com',
    isPlaceholder: false,
    copyHint: 'Salin Email',
    templateToCopy: 'habibi4656@gmail.com',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+62 857-9391-8136',
    href: 'https://wa.me/6285793918136',
    isPlaceholder: false,
    copyHint: 'Salin nomor WhatsApp',
    templateToCopy: '+6285793918136',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: '@Bobyzlxxy_',
    href: 'https://instagram.com/Bobyzlxxy_',
    isPlaceholder: false,
    copyHint: 'Salin Instagram',
    templateToCopy: 'https://instagram.com/Bobyzlxxy_',
  },
];
