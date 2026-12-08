/**
 * =========================================================================
 * PUSAT DATA PORTOFOLIO (PORTFOLIO DATA CONFIG)
 * =========================================================================
 * Ubah data di bawah ini (nama, bio, proyek, pengalaman, sertifikat, dll.)
 * agar sesuai dengan profil pribadi kamu.
 */

export const profile = {
  fullName: 'Muhammad Verdian',
  shortName: 'Muhammad Verdian',
  handle: 'verdyy02@gmail.com',
  initials: 'MV',
  avatarUrl: '/profile-photo.jpg',
  badgeId: 'DEV-2026-001',
  university: 'Sistem Informasi — Universitas Islam Kalimantan MAB',
  email: 'verdyy02@gmail.com',
  locationId: 'Indonesia',
  locationEn: 'Indonesia',
  cvUrl: '/CV-Muhammad-Vierdian-Aguina.pdf',
  socials: {
    github: 'https://github.com/verdyyx',
    linkedin: 'https://www.linkedin.com/in/verdyy',
    instagram: 'https://instagram.com/verdyyyy.____',
  },
};

export const skillsRow1 = [
  { name: 'React.js', color: '#38bdf8', icon: 'react' },
  { name: 'Next.js', color: '#94a3b8', icon: 'nextjs', monochrome: true },
  { name: 'TypeScript', color: '#3178c6', icon: 'typescript' },
  { name: 'JavaScript', color: '#f7df1e', icon: 'javascript', darkSurface: true },
  { name: 'Tailwind CSS', color: '#06b6d4', icon: 'tailwindcss' },
  { name: 'Vite', color: '#8b5cf6', icon: 'vite' },
  { name: 'Three.js', color: '#cbd5e1', icon: 'threejs', monochrome: true },
  { name: 'Figma', color: '#f24e1e', icon: 'figma' },
];

export const skillsRow2 = [
  { name: 'Node.js', color: '#339933', icon: 'nodejs' },
  { name: 'Express.js', color: '#94a3b8', icon: 'express', monochrome: true },
  { name: 'Laravel', color: '#ff2d20', icon: 'laravel' },
  { name: 'PostgreSQL', color: '#4169e1', icon: 'postgresql' },
  { name: 'Supabase', color: '#3ecf8e', icon: 'supabase' },
  { name: 'AWS Cloud', color: '#ff9900', icon: 'aws' },
  { name: 'Docker', color: '#2496ed', icon: 'docker' },
  { name: 'Git & GitHub', color: '#f97316', icon: 'github', monochrome: true },
];

export const certificatesData = [];

export const projectsData = [
  {
    id: 'proj-koskita',
    category: 'Web App',
    title: 'KosKita — Sistem Informasi Manajemen Kos',
    descriptionId:
      'Aplikasi manajemen kos berbasis web yang menghubungkan pengelola, penghuni, dan teknisi dalam satu platform — dilengkapi manajemen kamar, pembayaran & QRIS, pengaduan kerusakan, penugasan teknisi, laporan keuangan, serta pemesanan kamar.',
    descriptionEn:
      'A web-based boarding house management application connecting admins, tenants, and technicians in one platform — featuring room management, payments & QRIS, maintenance complaints, technician assignments, financial reports, and room booking.',
    tags: ['Laravel', 'PHP', 'MySQL', 'Blade', 'JavaScript', 'Vite'],
    image: '/koskita-preview.jpg',
    gradient: 'from-blue-600 via-indigo-700 to-slate-900',
    demoUrl: 'https://kostkita.web.id/',
    repoUrl: 'https://github.com/verdyyx/koskita',
    featured: true,
  },
  {
    id: 'proj-kopibanua',
    category: 'Website',
    title: 'Kopi Banua - Kopi Hitam Robusta Asli Banjarmasin',
    descriptionId: 'Website resmi untuk toko kopi Banua, menyajikan kopi hitam robusta asli Banjarmasin dengan kualitas tinggi dan rasa yang khas.',
    descriptionEn: 'The official website for Kopi Banua, showcasing their high-quality robusta coffee from Banjarmasin with a distinctive taste.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    image: '/kopibanua-preview.png',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    demoUrl: 'https://kopi-banua-web.vercel.app/',
    repoUrl: 'https://github.com/verdyyx/kopi-banua',
    featured: true,
  }
];

export const translations = {
  id: {
    navbar: {
      home: 'Beranda',
      about: 'Tentang',
      projects: 'Proyek',
      contact: 'Kontak',
    },
    hero: {
      badge: 'Tersedia untuk Kolaborasi & Proyek',
      greeting: 'Halo Semua, saya',
      roleWords: [
        'Junior Web Developer',
        'UI/UX & Creative Thinking',
        'Leadership & Project Management',
        'Communication & Public Relations',
        'Arabic Language – Intermediate / Basic Translation',
        'Eksplorer Cloud & Integrasi AI',
      ],
      welcome:
        'Membangun aplikasi web modern yang cepat, responsif, dan berfokus pada pengalaman pengguna. Selamat datang di',
      website: 'portofolio digital saya.',
      downloadCv: 'Unduh CV',
      contactMe: 'Hubungi Saya',
      dragHint: 'Geser atau tarik kartu ID 3D',
    },
    about: {
      badge: 'TENTANG SAYA',
      title: 'Mengenal Lebih Dekat',
      subtitle:
        'Perpaduan antara ketajaman engineering, desain antarmuka modern, dan pemanfaatan teknologi AI & cloud.',
      heading: 'Membangun Pengalaman Web yang Bermakna & Skalabel',
      bio1: 'Saya adalah mahasiswa program studi S1 Sistem Informasi Universitas Islam Kalimantan Muhammad Arsyad Al Banjari (UNISKA MAB). Cita cita saya adalah menjadi pengembang web yang berfokus pada pembuatan antarmuka modern menggunakan React, TypeScript, dan Tailwind CSS, sekaligus merancang backend yang terstruktur dengan Node.js, Laravel, dan PostgreSQL.',
      bio2: 'Saya senang menerjemahkan ide dan kreatvitas menjadi produk digital yang presisi, cepat diakses, serta mudah dipelihara — lengkap dengan sentuhan interaktif seperti WebGL/3D dan integrasi kecerdasan buatan.',
      stats: [
        { value: '2', label: 'Proyek Selesai' },
        { value: '2+ Thn', label: 'Pengalaman Coding' },
        { value: '0', label: 'Sertifikasi Resmi' },
        { value: '100%', label: 'Fokus Kualitas UI/UX' },
      ],
      expTitle: 'Pendidikan & Pengalaman',
      expSubtitle: 'Perjalanan akademik, organisasi, dan pengembangan perangkat lunak',
      timeline: [
        {
          id: 'exp-1',
          type: 'edu',
          institution: 'Pondok Pesantren Al-Kautsar',
          role: 'Madrasah Aliyah Al-Kautsar',
          period: '2022 — 2025',
          description:
            'Berfokus pada pembelajaran agama dan Bahasa Arab',
          skills: ['Bahasa Arab', 'Pendidikan Agama Islam'],
        },
        {
          id: 'exp-2',
          type: 'edu',
          institution: 'Universitas Islam Kalimantan MAB',
          role: 'S1 Sistem Informasi',
          period: '2025 — Sekarang',
          description:
            'Mendalami rekayasa perangkat lunak, struktur data, basis data relasional, jaringan komputer, dan pengembangan sistem berbasis web.',
          skills: ['Software Engineering', 'Algorithms', 'Databases', 'Web Systems'],
        },
        {
          id: 'exp-4',
          type: 'work',
          institution: 'Organisasi Santri Pondok Pesantren Al-Kautsar (OSPA)',
          role: 'Sekretaris OSPA',
          period: '2024 — 2025',
          description:
            'Bertanggung jawab atas administrasi kesekretariatan, pengelolaan surat-menyurat, Mengelola laporan pertanggung jawaban, dokumentasi kegiatan, serta koordinasi rapat dan program kerja organisasi santri.',
          skills: ['Administrasi', 'Kesekretariatan', 'Manajemen Organisasi', 'Komunikasi'],
        },
        {
          id: 'exp-3',
          type: 'work',
          institution: 'Himpunan Mahasiswa Prodi Sistem Informasi (HMP-SI)',
          role: 'Anggota Muda Divisi Keorganisasian',
          period: '2025 — 2026',
          description:
            'Berperan aktif dalam pengelolaan keorganisasian, pengembangan kaderisasi anggota, serta koordinasi dan pelaksanaan program kerja himpunan mahasiswa program studi.',
          skills: ['Kepemimpinan', 'Manajemen Organisasi', 'Komunikasi', 'Kerja Tim'],
        },
      ],
    },
    tools: {
      badge: 'TECH STACK & TOOLS',
      title: 'Teknologi yang Saya Gunakan',
      subtitle:
        'Kombinasi framework frontend modern, layanan backend, database, dan cloud tools untuk hasil terbaik.',
    },
    certificates: {
      badge: 'SERTIFIKASI & PENCAPAIAN',
      title: 'Lisensi & Sertifikat',
      subtitle:
        'Kredensial resmi dari pelatihan industri untuk menjaga standar kompetensi pengembangan perangkat lunak.',
      filterAll: 'Semua',
      filterDicoding: 'Dicoding',
      filterOther: 'Cloud & Lainnya',
      showMore: 'Lihat Semua Sertifikat',
      showLess: 'Tampilkan Lebih Sedikit',
      verify: 'Lihat Kredensial',
      credentialPrefix: 'ID Kredensial',
      emptyMessage: 'Belum ada sertifikat yang ditambahkan.',
    },
    projects: {
      badge: 'KARYA PILIHAN',
      title: 'Proyek Terbaru',
      subtitle:
        'Beberapa aplikasi web dan sistem yang telah saya rancang serta kembangkan dengan standar kode modern.',
      filterAll: 'Semua',
      filterWebsite: 'Website',
      filterWebApp: 'Web App',
      liveDemo: 'Demo Langsung',
      sourceCode: 'Kode Sumber',
      featured: 'Unggulan',
      emptyCategory: 'Belum ada proyek di kategori ini.',
    },
    contact: {
      badge: 'HUBUNGI SAYA',
      title: 'Mari Berkolaborasi',
      subtitle:
        'Punya ide proyek, peluang kerja, atau sekadar ingin berdiskusi seputar teknologi? Kirim pesan kapan saja.',
      infoTitle: 'Informasi Kontak',
      infoDesc:
        'Saya terbuka untuk proyek freelance, magang, maupun kolaborasi pengembangan produk digital.',
      emailLabel: 'Email',
      locationLabel: 'Lokasi',
      location: 'Indonesia (Remote / Hybrid)',
      availabilityLabel: 'Ketersediaan',
      responseTime: 'Biasanya membalas dalam 24 jam',
      formTitle: 'Kirim Pesan Langsung',
      nameLabel: 'Nama Lengkap',
      namePlaceholder: 'Masukkan nama kamu',
      emailInputLabel: 'Alamat Email',
      emailPlaceholder: 'nama@email.com',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Diskusi proyek web / kolaborasi',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Ceritakan kebutuhan atau ide proyek kamu...',
      submitBtn: 'Kirim Pesan',
      sendingBtn: 'Mengirim...',
      successMsg:
        'Pesan berhasil disiapkan! Terima kasih sudah menghubungi — saya akan segera merespons.',
    },
    footer: {
      createdBy: 'Dibuat dengan dedikasi oleh',
      brandName: profile.shortName,
      rights: 'Seluruh hak cipta dilindungi.',
      builtWith: 'React + Tailwind CSS + Three.js',
    },
  },
  en: {
    navbar: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
    },
    hero: {
      badge: 'Available for Projects & Collaboration',
      greeting: 'Hello everyone, I am',
      roleWords: [
        'Fullstack & Frontend Developer',
        'React.js & Tailwind CSS Specialist',
        'Interactive UI/UX Engineer',
        'Cloud & AI Integration Explorer',
      ],
      welcome:
        'Building fast, responsive, user-centered modern web applications. Welcome to',
      website: 'my digital portfolio.',
      downloadCv: 'Download CV',
      contactMe: 'Contact Me',
      dragHint: 'Drag or pull the 3D ID badge',
    },
    about: {
      badge: 'ABOUT ME',
      title: 'Getting to Know Me',
      subtitle:
        'Combining solid software engineering, clean interface design, and practical cloud & AI integrations.',
      heading: 'Crafting Meaningful & Scalable Web Experiences',
      bio1: 'I am an undergraduate student in the Information Systems program at the Islamic University of Kalimantan (UNISKA MAB). My dream is to become a web developer focusing on creating modern interfaces using React, TypeScript, and Tailwind CSS, while also designing a structured backend with Node.js, Laravel, and PostgreSQL.',
      bio2: 'I enjoy translating and creativity concepts into pixel-accurate, fast, and maintainable products — enhanced with interactive touches like WebGL/3D graphics and AI-powered workflows.',
      stats: [
        { value: '2', label: 'Projects Completed' },
        { value: '2+ Yrs', label: 'Coding Experience' },
        { value: '0', label: 'Verified Certificates' },
        { value: '100%', label: 'UI/UX Craft Focus' },
      ],
      expTitle: 'Education & Experience',
      expSubtitle: 'Academic background, trainings, and software engineering journey',
      timeline: [
        {
          id: 'exp-1',
          type: 'edu',
          institution: 'Al-kautsar Islamic Boarding School',
          role: 'Islamic Senior High School',
          period: '2022 — 2025',
          description:
            'Focusing on Arabic language learning and religious values',
          skills: ['Arabic Languages', 'Religious Education'],
        },
        {
          id: 'exp-2',
          type: 'edu',
          institution: 'Islamic University of Kalimantan MAB',
          role: 'B.Sc. in Information System',
          period: '2025 — Present',
          description:
            'Focusing on software engineering, data structures, relational databases, computer networks, and web systems architecture.',
          skills: ['Software Engineering', 'Algorithms', 'Databases', 'Web Systems'],
        },
        {
          id: 'exp-4',
          type: 'work',
          institution: 'Al-Kautsar Islamic Boarding School Student Organization (OSPA)',
          role: 'Secretary of OSPA',
          period: '2024 — 2025',
          description:
            'Responsible for secretariat administration, official correspondence management, managing accountability reports, activity documentation, as well as coordinating meetings and student organization programs.',
          skills: ['Administration', 'Secretarial Duties', 'Organizational Management', 'Communication'],
        },
        {
          id: 'exp-3',
          type: 'work',
          institution: 'Information Systems Student Association (HMP-SI)',
          role: 'Junior Member, Organizational Division',
          period: '2025 — 2026',
          description:
            'Actively involved in organizational management, member development, as well as coordinating and executing student association work programs.',
          skills: ['Leadership', 'Organizational Management', 'Communication', 'Teamwork'],
        },
      ],
    },
    tools: {
      badge: 'TECH STACK & TOOLS',
      title: 'Technologies I Work With',
      subtitle:
        'A curated set of modern frontend frameworks, backend services, databases, and cloud tools.',
    },
    certificates: {
      badge: 'CERTIFICATIONS & ACHIEVEMENTS',
      title: 'Licenses & Certificates',
      subtitle:
        'Verified industry credentials supporting modern software development standards.',
      filterAll: 'All',
      filterDicoding: 'Dicoding',
      filterOther: 'Cloud & Other',
      showMore: 'Show All Certificates',
      showLess: 'Show Less',
      verify: 'View Credential',
      credentialPrefix: 'Credential ID',
      emptyMessage: 'No certificates have been added yet.',
    },
    projects: {
      badge: 'SELECTED WORK',
      title: 'Featured Projects',
      subtitle:
        'Web applications and systems designed and built with modern architecture and clean UX.',
      filterAll: 'All',
      filterWebsite: 'Website',
      filterWebApp: 'Web App',
      liveDemo: 'Live Demo',
      sourceCode: 'Source Code',
      featured: 'Featured',
      emptyCategory: 'No projects in this category yet.',
    },
    contact: {
      badge: 'GET IN TOUCH',
      title: "Let's Work Together",
      subtitle:
        'Have a project idea, job opportunity, or just want to chat about tech? Feel free to reach out.',
      infoTitle: 'Contact Information',
      infoDesc:
        'Open for freelance projects, internships, and collaborative digital product development.',
      emailLabel: 'Email',
      locationLabel: 'Location',
      location: 'Indonesia (Remote / Hybrid)',
      availabilityLabel: 'Availability',
      responseTime: 'Usually replies within 24 hours',
      formTitle: 'Send a Direct Message',
      nameLabel: 'Full Name',
      namePlaceholder: 'Enter your name',
      emailInputLabel: 'Email Address',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Web project discussion / collaboration',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about your project or idea...',
      submitBtn: 'Send Message',
      sendingBtn: 'Sending...',
      successMsg:
        'Message prepared successfully! Thanks for reaching out — I will get back to you soon.',
    },
    footer: {
      createdBy: 'Crafted with care by',
      brandName: profile.shortName,
      rights: 'All rights reserved.',
      builtWith: 'React + Tailwind CSS + Three.js',
    },
  },
};
