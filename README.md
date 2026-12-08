# portfolio-react.js
Portfolio ini disusun untuk memenuhi tugas sistem operasi 

# Developer Portfolio — Muhammad Vierdian Aguina

Website portofolio pribadi untuk menampilkan profil, kemampuan, proyek, dan cara menghubungi saya. Dibangun dengan React, Vite, dan Tailwind CSS, dengan tampilan responsif, mode terang/gelap, dan dua bahasa (Indonesia dan Inggris).

**Demo:** (https://muhammadverdian.vercel.app)

## Tentang

Saya mahasiswa S1 Sistem Informasi di Universitas Islam Kalimantan Muhammad Arsyad Al-Banjari (UNISKA MAB), Banjarmasin. Saya fokus pada pengembangan web: membuat antarmuka yang rapi dan mudah dipakai, sekaligus merancang sisi server yang terstruktur. Portofolio ini merangkum proyek dan kemampuan yang sudah saya kerjakan.

## Fitur

- **Dua bahasa:** pilih Indonesia atau Inggris lewat tombol di navbar.
- **Mode terang dan gelap**, tersimpan sesuai pilihan pengunjung.
- **Foto profil mengambang** dengan ikon teknologi (JavaScript, Python, HTML, PHP, Vite, Laravel) yang ikut bergerak, foto yang berganti otomatis setiap 5 detik, dan tombol lagu.
- **Kartu 3D interaktif** pada bagian hero.
- **Animasi muncul saat di-scroll** dan efek mengetik pada teks hero.
- **Marquee tech stack** dan bagian sertifikat.
- **Formulir kontak** yang mengirim pesan langsung ke email.
- **Responsif** untuk HP, tablet, dan desktop. Animasi dimatikan otomatis bagi pengguna yang menyalakan opsi "kurangi gerakan".

## Teknologi

| Bagian | Yang dipakai |
| --- | --- |
| Framework | React |
| Build tool | Vite |
| Styling | Tailwind CSS, PostCSS |
| Ikon | lucide-react |


## Struktur Proyek

```
developer-portfolio/
├── public/                 # aset statis (foto, logo teknologi, audio)
├── src/
│   ├── components/         # Navbar, Hero, About, Projects, Certificates,
│   │                       # SkillsMarquee, Contact, Footer, dan lainnya
│   ├── context/            # LanguageContext, ThemeContext
│   ├── data/
│   │   └── portfolioData.js   # data profil dan proyek
│   ├── hooks/
│   │   └── useReveal.js    # animasi muncul saat di-scroll
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Menjalankan di Komputer Sendiri

Pastikan Node.js sudah terpasang.

```bash
# 1. Salin repositori
git clone <url-repositori-kamu>
cd developer-portfolio

# 2. Pasang dependensi
npm install

# 3. Jalankan mode pengembangan
npm run dev
```

Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`).

Untuk membuat versi produksi:

```bash
npm run build      # hasilnya di folder dist/
npm run preview    # mencoba hasil build secara lokal
```


Restart `npm run dev` setelah membuat file ini. Jika di-deploy ke Vercel atau Netlify, tambahkan variabel yang sama di pengaturan *Environment Variables*.

## Mengubah Isi Portofolio

- **Profil, proyek, dan sertifikat:** edit `src/data/portfolioData.js`.
- **Teks dan terjemahan:** edit `src/context/LanguageContext.jsx`.
- **Foto profil dan lagu:** ganti file di folder `public/` (misalnya `foto-saya.jpg` dan `audio/lagu.mp3`).
- **Warna dan tema:** atur di `tailwind.config.js` dan `src/index.css`.

## Proyek yang Ditampilkan

- **KosKita:** sistem manajemen kos berbasis Laravel, dengan katalog kamar, pembayaran lewat QRIS, dan laporan keluhan penghuni.
- **Kopi Banua:** website kedai kopi dengan HTML, CSS, dan JavaScript.

## Kontak

- Email: verdyy02@gmail.com
- GitHub / LinkedIn / Instagram: lihat bagian Kontak di website.

## Lisensi

Kode di repositori ini dibuat untuk keperluan portofolio pribadi. Foto, lagu, dan logo teknologi adalah milik masing-masing pemiliknya.
