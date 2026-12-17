/* ============================================================
   i18n.js — Bilingual Localization & /english URL Router
   Supports: Bahasa Indonesia ('id') at / and English ('en') at /english
   ============================================================ */

(() => {
  const translations = {
    id: {
      // Document Meta
      'meta.title': 'Muhammad Ahsanur Rafi — Portofolio',
      'meta.description': 'Portofolio Muhammad Ahsanur Rafi — Machine Learning Engineer, UI/UX Designer, Web Developer. Fresh graduate Informatika UPN Veteran Jawa Timur (IPK 3.82).',

      // Navbar & Language Switcher
      'nav.aria': 'Navigasi Utama',
      'nav.logoAria': 'Beranda',
      'nav.about': 'About',
      'nav.projects': 'Projek',
      'nav.skills': 'Skills',
      'nav.experience': 'Pengalaman',
      'nav.certificates': 'Sertifikat',
      'nav.interests': 'Minat',
      'nav.contact': 'Kontak',
      'nav.searchAria': 'Cari navigasi (Ctrl+K)',
      'nav.searchTitle': 'Cari navigasi (Ctrl+K)',
      'nav.cvAria': 'Download CV Rafi',
      'nav.cvText': 'CV',
      'nav.downloadCv': 'Download CV',
      'nav.cvHref': 'assets/cv/CV_Muhammad_Ahsanur_Rafi.pdf',
      'nav.hamburgerOpenAria': 'Buka menu navigasi',
      'nav.hamburgerCloseAria': 'Tutup menu navigasi',
      'nav.langGroupAria': 'Pilih bahasa website',
      'nav.langLabelMobile': 'Bahasa / Language',
      'nav.langIdFull': 'Indonesia',
      'nav.langEnFull': 'English',

      // 00 / Hero
      'hero.greeting': '00 / Halo, saya',
      'hero.tagline': 'Fresh Graduate Informatika · UPN "Veteran" Jawa Timur. Berfokus pada perancangan model deep learning efisien, desain UI/UX berbasis riset pengguna, dan integrasi web modern.',
      'hero.ctaProjects': 'Lihat Projek',
      'hero.ctaContact': 'Hubungi Saya',
      'hero.linkedinAria': 'Profil LinkedIn Muhammad Ahsanur Rafi',
      'hero.emailAria': 'Kirim Email ke Rafi',
      'hero.photoAlt': 'Foto Profil Muhammad Ahsanur Rafi',

      // 01 / About
      'about.label': '01 / About',
      'about.title': 'Tentang Saya',
      'about.desc': 'Saya merupakan lulusan baru dengan gelar Sarjana Informatika dari UPN Veteran Jawa Timur. Saya memiliki pengalaman dan minat yang kuat di bidang Machine Learning, Computer Vision, UI/UX, dan Web Development. Saya juga sangat tertarik untuk terus mendalami Kecerdasan Buatan (AI) dan dunia bisnis. Saya adalah individu yang jujur dan bertanggung jawab, dengan kemampuan penalaran logis, analitis, dan berpikir kritis. Saya disiplin, komunikatif, mudah beradaptasi, dan memiliki keinginan untuk mempelajari hal-hal baru.',
      'about.statProjects': 'Projek Utama',
      'about.statPublications': 'Publikasi Ilmiah',
      'about.statCertificates': 'Sertifikat Resmi',
      'about.statGpa': 'IPK Kelulusan',

      // 02 / Projects
      'projects.label': '02 / Projek',
      'projects.title': 'Projek & Riset Pilihan',
      'projects.filterAll': 'Semua',
      'projects.filterMl': 'Machine Learning',
      'projects.filterUiux': 'UI/UX Design',
      'projects.filterWebdev': 'Web Development',
      'projects.filterResearch': 'Riset & Publikasi',
      'projects.viewDetail': 'Lihat Detail',

      // Project Cards
      'proj.skripsi.cardAria': 'Buka detail Skripsi MobileNetV3Small',
      'proj.skripsi.imgAlt': 'Confusion Matrix Model MobileNetV3Small',
      'proj.skripsi.galleryCount': '5 Gambar',
      'proj.skripsi.galleryAria': '5 gambar projek',
      'proj.skripsi.badge': 'Machine Learning · Skripsi S1',
      'proj.skripsi.desc': 'Klasifikasi penyakit daun kentang dengan optimasi Bayesian dan transfer learning dua fase. Akurasi internal 98.15% pada ukuran model ultra-ringan 3,59 MB.',
      'proj.skripsi.extLabel': 'Buka Repositori',
      'proj.skripsi.extAria': 'Buka Repositori Skripsi UPN',

      'proj.magang.cardAria': 'Buka detail Redesain UI/UX SILOBA',
      'proj.magang.imgAlt': 'Mockup Beranda Website SILOBA Dinkes Jatim',
      'proj.magang.galleryCount': '5 Gambar',
      'proj.magang.galleryAria': '5 gambar projek',
      'proj.magang.badge': 'UI/UX Design · Magang Mandiri',
      'proj.magang.title': 'Pembaruan Desain UI/UX Website SILOBA di Dinas Kesehatan Provinsi Jawa Timur',
      'proj.magang.desc': 'Rancangan ulang antarmuka sistem informasi alokasi dan distribusi obat (11 halaman pengguna & admin). Dilengkapi fitur baru filter alokasi tahunan dan program kesehatan berbasis User-Centered Design.',
      'proj.magang.extLabel': 'Buka Figma',
      'proj.magang.extAria': 'Buka Desain Figma SILOBA',

      'proj.sinta4.cardAria': 'Buka detail Jurnal Sinta 4',
      'proj.sinta4.imgAlt': 'Eksplorasi Variasi Dataset Daun Kentang',
      'proj.sinta4.galleryCount': '4 Gambar',
      'proj.sinta4.galleryAria': '4 gambar projek',
      'proj.sinta4.badge': 'Riset & Publikasi · Jurnal Sinta 4',
      'proj.sinta4.desc': 'Studi komparasi partisi dataset berstrata pada 4.988 citra. Rasio 70:15:15 menghasilkan akurasi tertinggi 96.80% (rata-rata 96.53 ± 0.35%). Dipublikasikan di Bit-Tech Vol. 9 No. 1 (Agustus 2026).',
      'proj.sinta4.extLabel': 'Buka Jurnal (DOI)',
      'proj.sinta4.extAria': 'Buka Jurnal DOI Bit-Tech',

      'proj.santika.cardAria': 'Buka detail Artikel SANTIKA',
      'proj.santika.imgAlt': 'Augmentasi Citra Daun Kentang ResNet50',
      'proj.santika.galleryCount': '3 Gambar',
      'proj.santika.galleryAria': '3 gambar projek',
      'proj.santika.badge': 'Presenter Artikel · SANTIKA 2024',
      'proj.santika.title': 'Klasifikasi Penyakit Daun Kentang Menggunakan Metode ResNet50',
      'proj.santika.descHtml': 'Riset komparatif awal klasifikasi daun kentang memanfaatkan transfer learning ResNet50 dengan kustomisasi Dual Pooling (GAP + GMP) dan teknik oversampling. Dipresentasikan sebagai <strong>Presenter / Pemakalah Artikel Ilmiah di SANTIKA 2024</strong>.',
      'proj.santika.tag1': 'Presenter SANTIKA',
      'proj.santika.detailLabel': 'Lihat Detail Pemakalah',

      'proj.undangan.cardAria': 'Buka detail Undangan Pernikahan Online',
      'proj.undangan.imgAlt': 'Cover Undangan Pernikahan Online Jihan & Ilham',
      'proj.undangan.galleryCount': '4 Gambar',
      'proj.undangan.galleryAria': '4 gambar projek',
      'proj.undangan.badge': 'Web Development · Undangan Digital',
      'proj.undangan.title': 'Undangan Pernikahan Online — Jihan & Ilham',
      'proj.undangan.desc': 'Website undangan pernikahan digital interaktif mobile-first untuk pernikahan kakak kandung. Dilengkapi animasi kelopak bunga, video highlight, hitung mundur, peta lokasi, dan RSVP real-time berbasis Firebase Firestore.',
      'proj.undangan.extLabel': 'Buka Website',
      'proj.undangan.extAria': 'Buka Website Undangan Jihan & Ilham',

      // 03 / Skills
      'skills.label': '03 / Skills',
      'skills.title': 'Skills & Kompetensi',
      'skills.htmlSemantic': 'HTML5 Semantik',
      'skills.cloudDb': 'Cloud Database Integration (Firebase Realtime Database/Firestore & Google Sheets)',
      'skills.softSubtitle': 'Karakter Kerja & Nilai Personal',
      'skills.soft1': 'Berpikir Logis',
      'skills.soft2': 'Analitis',
      'skills.soft3': 'Kritis',
      'skills.soft4': 'Komunikatif',
      'skills.soft5': 'Kejujuran',
      'skills.soft6': 'Tanggung Jawab',
      'skills.soft7': 'Kemampuan Beradaptasi',
      'skills.soft8': 'Menjaga Integritas',
      'skills.otherSubtitle': 'Tools & Software Pendukung',

      // 04 / Experience
      'exp.label': '04 / Pengalaman',
      'exp.title': 'Pendidikan & Pengalaman',
      'exp.edu.period': 'Agustus 2021 — Juli 2026',
      'exp.edu.title': 'Sarjana Komputer (S.Kom.) — Teknik Informatika',
      'exp.edu.subtitle': 'Universitas Pembangunan Nasional "Veteran" Jawa Timur, Surabaya',
      'exp.edu.descHtml': 'Lulus dengan Indeks Prestasi Kumulatif <strong>3.82 / 4.00</strong> (Fresh Graduate). Menghasilkan tugas akhir skripsi bertaraf publikasi jurnal nasional Sinta 4 dan artikel ilmiah SANTIKA mengenai klasifikasi penyakit daun kentang berbasis transfer learning MobileNetV3-Small.',
      'exp.intern.period': 'Juli 2024 — Agustus 2024',
      'exp.intern.title': 'UI/UX Designer — Magang Mandiri',
      'exp.intern.subtitle': 'Dinas Kesehatan Provinsi Jawa Timur, Surabaya',
      'exp.intern.desc': 'Merancang purwarupa interaktif High-Fidelity 11 halaman sistem informasi alokasi obat (SILOBA) di Figma. Berhasil mengintegrasikan fitur baru penyaringan alokasi obat berdasarkan tahun anggaran & program kesehatan serta merapikan alur permintaan obat lintas 38 Dinkes Kabupaten/Kota.',
      'exp.bangkit.period': 'Agustus 2023 — Desember 2023',
      'exp.bangkit.title': 'Cloud Computing Learning Path — MSIB Studi Independen',
      'exp.bangkit.subtitle': 'Bangkit Academy by Google, GoTo, Traveloka',
      'exp.bangkit.desc': 'Menyelesaikan program intensif komputasi awan setara 900+ jam pelatihan mandiri & bimbingan ahli industri. Menguasai arsitektur Google Cloud Platform, pengembangan RESTful API dengan Node.js/Hapi, serta kolaborasi capstone project berskala tim.',

      // 05 / Certificates
      'cert.label': '05 / Kredensial',
      'cert.title': 'Sertifikat Resmi',
      'cert.verify': 'Tampilkan Kredensial',
      'cert.bnsp.aria': 'Perbesar Sertifikat BNSP Junior Web Programmer',
      'cert.bnsp.alt': 'Sertifikat Kompetensi BNSP Junior Web Programmer',
      'cert.bnsp.caption': 'Sertifikat Kompetensi Junior Web Programmer — BNSP / LSP UPN Veteran Jawa Timur (Oktober 2025)',
      'cert.bnsp.meta': 'BNSP / LSP UPN Veteran Jatim · 2025',
      'cert.bangkit.aria': 'Perbesar Sertifikat Bangkit Academy Cloud Computing',
      'cert.bangkit.alt': 'Sertifikat Bangkit Academy Cloud Computing Learning Path',
      'cert.bangkit.caption': 'Bangkit Academy 2023 — Cloud Computing Learning Path by Google, GoTo, Traveloka (Januari 2024)',
      'cert.bisa.aria': 'Perbesar Sertifikat Basic Excel BISA AI Academy',
      'cert.bisa.alt': 'Sertifikat Basic Excel BISA AI Academy',
      'cert.bisa.caption': 'Pelatihan Asinkronus Basic Excel — LKP BISA AI Academy (November 2026)',
      'cert.gcp.aria': 'Perbesar Sertifikat Menjadi Google Cloud Engineer',
      'cert.gcp.alt': 'Sertifikat Menjadi Google Cloud Engineer',
      'cert.gcp.caption': 'Menjadi Google Cloud Engineer — Dicoding Academy (November 2023)',
      'cert.gcp.name': 'Menjadi Google Cloud Engineer',
      'cert.gcp.linkAria': 'Tampilkan Kredensial Menjadi Google Cloud Engineer',
      'cert.backend.aria': 'Perbesar Sertifikat Back-End Google Cloud',
      'cert.backend.alt': 'Sertifikat Aplikasi Back-End untuk Pemula dengan Google Cloud',
      'cert.backend.caption': 'Belajar Membuat Aplikasi Back-End untuk Pemula dengan Google Cloud — Dicoding Academy (Oktober 2023)',
      'cert.backend.name': 'Aplikasi Back-End Pemula (Google Cloud)',
      'cert.backend.linkAria': 'Tampilkan Kredensial Belajar Membuat Aplikasi Back-End',
      'cert.js.aria': 'Perbesar Sertifikat Dasar Pemrograman JavaScript',
      'cert.js.alt': 'Sertifikat Belajar Dasar Pemrograman JavaScript',
      'cert.js.caption': 'Belajar Dasar Pemrograman JavaScript (Validasi AWS) — Dicoding Academy (September 2023)',
      'cert.js.name': 'Dasar Pemrograman JavaScript',
      'cert.js.meta': 'Dicoding Academy (Validasi AWS) · 2023',
      'cert.js.linkAria': 'Tampilkan Kredensial Belajar Dasar Pemrograman JavaScript',
      'cert.web.aria': 'Perbesar Sertifikat Dasar Pemrograman Web',
      'cert.web.alt': 'Sertifikat Belajar Dasar Pemrograman Web',
      'cert.web.caption': 'Belajar Dasar Pemrograman Web — Dicoding Academy (September 2023)',
      'cert.web.name': 'Dasar Pemrograman Web',
      'cert.web.linkAria': 'Tampilkan Kredensial Belajar Dasar Pemrograman Web',

      // 06 / Interests
      'int.label': '06 / Minat & Hobi',
      'int.title': 'Di Luar Komputer & Riset',
      'int.hobiBadge': '01 / Kategori Hobi',
      'int.hobiTitle': 'Hobi & Rekreasi',
      'int.hobiDesc': 'Aktivitas rutin untuk menjaga kebugaran jasmani, melatih fokus fisik, dan menyegarkan pikiran.',
      'int.h1': 'Badminton',
      'int.h2': 'Bermain Game',
      'int.h3': 'Menonton Film',
      'int.h4': 'Bermain dengan Hewan Peliharaan',
      'int.h5': 'Workout',
      'int.h6': 'Jogging',
      'int.minatBadge': '02 / Kategori Minat',
      'int.minatTitle': 'Minat & Eksplorasi Keilmuan',
      'int.minatDesc': 'Bidang keilmuan mendalam yang terus saya pelajari untuk memperkaya wawasan berpikir dan ketenangan jiwa.',
      'int.m1': 'Teknologi & AI',
      'int.m2': 'Kesehatan',
      'int.m3': 'Ilmu Psikologi',
      'int.m4': 'Spiritualitas & Nilai Religius',

      // 07 / Contact & Footer
      'contact.label': '07 / Kontak',
      'contact.title': 'Mari Terhubung',
      'contact.text': 'Saya terbuka untuk peluang karier full-time, proyek lepas (freelance), maupun kolaborasi riset di bidang Machine Learning, UI/UX Design, dan Web Development. Silakan sapa saya melalui email atau jaringan profesional LinkedIn.',
      'contact.location': 'Jawa Timur, Indonesia',
      'contact.sendEmail': 'Kirim Email',
      'footer.text': '© 2026 Muhammad Ahsanur Rafi · Dirancang dengan prinsip Minimalist Tech Elegance.',

      // Modal, Lightbox & Command Palette
      'modal.aria': 'Detail Projek',
      'modal.closeAria': 'Tutup jendela modal',
      'modal.prevAria': 'Gambar sebelumnya',
      'modal.prevTitle': 'Gambar sebelumnya (Panah Kiri)',
      'modal.nextAria': 'Gambar berikutnya',
      'modal.nextTitle': 'Gambar berikutnya (Panah Kanan)',
      'modal.stageAria': 'Pratinjau gambar projek (Klik untuk perbesar layar penuh)',
      'modal.thumbsAria': 'Daftar thumbnail gambar projek',
      'modal.zoomHint': 'Perbesar',
      'modal.secProblem': 'Permasalahan',
      'modal.secSolution': 'Solusi yang Diterapkan',
      'modal.secProcess': 'Proses Pengerjaan',
      'modal.secTools': 'Tools & Teknologi',
      'modal.secResults': 'Hasil & Metrik',
      'modal.defaultLink': 'Buka Tautan',
      'lightbox.aria': 'Lihat Sertifikat Penuh',
      'lightbox.closeAria': 'Tutup penampil sertifikat',
      'cmd.aria': 'Navigasi Cepat (Command Palette)',
      'cmd.placeholder': 'Cari bagian atau projek... (cth: Skripsi, CV, Skills, English)',
      'cmd.inputAria': 'Ketik pencarian',
      'cmd.closeAria': 'Tutup Command Palette',
      'cmd.footerHtml': 'Gunakan <kbd>↑</kbd> <kbd>↓</kbd> memilih &middot; <kbd>↵</kbd> buka &middot; <kbd>ESC</kbd> tutup'
    },

    en: {
      // Document Meta
      'meta.title': 'Muhammad Ahsanur Rafi — Portfolio',
      'meta.description': 'Portfolio of Muhammad Ahsanur Rafi — Machine Learning Engineer, UI/UX Designer, Web Developer. Informatics Fresh Graduate from UPN "Veteran" Jawa Timur (GPA 3.82).',

      // Navbar & Language Switcher
      'nav.aria': 'Main Navigation',
      'nav.logoAria': 'Home',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.skills': 'Skills',
      'nav.experience': 'Experience',
      'nav.certificates': 'Certificates',
      'nav.interests': 'Interests',
      'nav.contact': 'Contact',
      'nav.searchAria': 'Quick search navigation (Ctrl+K)',
      'nav.searchTitle': 'Quick search navigation (Ctrl+K)',
      'nav.cvAria': 'Download Rafi Resume (PDF)',
      'nav.cvText': 'CV',
      'nav.downloadCv': 'Download CV',
      'nav.cvHref': 'assets/cv/Muhammad_Ahsanur_Rafi-resume.pdf',
      'nav.hamburgerOpenAria': 'Open navigation menu',
      'nav.hamburgerCloseAria': 'Close navigation menu',
      'nav.langGroupAria': 'Select website language',
      'nav.langLabelMobile': 'Language / Bahasa',
      'nav.langIdFull': 'Indonesia',
      'nav.langEnFull': 'English',

      // 00 / Hero
      'hero.greeting': '00 / Hello, I am',
      'hero.tagline': 'Informatics Fresh Graduate · UPN "Veteran" Jawa Timur. Focused on engineering efficient deep learning models, research-driven UI/UX design, and modern web integration.',
      'hero.ctaProjects': 'View Projects',
      'hero.ctaContact': 'Contact Me',
      'hero.linkedinAria': 'LinkedIn Profile of Muhammad Ahsanur Rafi',
      'hero.emailAria': 'Send Email to Rafi',
      'hero.photoAlt': 'Profile Photo of Muhammad Ahsanur Rafi',

      // 01 / About
      'about.label': '01 / About',
      'about.title': 'About Me',
      'about.desc': 'I am a fresh graduate holding a Bachelor\'s degree in Informatics from UPN "Veteran" Jawa Timur. I have strong hands-on experience and passion in Machine Learning, Computer Vision, UI/UX Design, and Web Development, and I am eager to continue exploring Artificial Intelligence (AI) and business solutions. I am an honest, accountable individual with logical reasoning, analytical depth, and critical thinking skills. I am disciplined, communicative, adaptable, and always motivated to learn new technologies.',
      'about.statProjects': 'Key Projects',
      'about.statPublications': 'Scientific Papers',
      'about.statCertificates': 'Official Certificates',
      'about.statGpa': 'Cumulative GPA',

      // 02 / Projects
      'projects.label': '02 / Projects',
      'projects.title': 'Featured Projects & Research',
      'projects.filterAll': 'All',
      'projects.filterMl': 'Machine Learning',
      'projects.filterUiux': 'UI/UX Design',
      'projects.filterWebdev': 'Web Development',
      'projects.filterResearch': 'Research & Publications',
      'projects.viewDetail': 'View Details',

      // Project Cards
      'proj.skripsi.cardAria': 'Open details for MobileNetV3Small Undergraduate Thesis',
      'proj.skripsi.imgAlt': 'MobileNetV3Small Confusion Matrix Model Visualization',
      'proj.skripsi.galleryCount': '5 Images',
      'proj.skripsi.galleryAria': '5 project images',
      'proj.skripsi.badge': 'Machine Learning · Undergraduate Thesis',
      'proj.skripsi.desc': 'Potato leaf disease classification powered by Bayesian Optimization and two-phase transfer learning. Achieved 98.15% internal test accuracy in an ultra-lightweight 3.59 MB model.',
      'proj.skripsi.extLabel': 'Open Repository',
      'proj.skripsi.extAria': 'Open UPN Thesis Repository',

      'proj.magang.cardAria': 'Open details for SILOBA UI/UX Redesign',
      'proj.magang.imgAlt': 'SILOBA Website Landing Page Mockup for East Java Health Office',
      'proj.magang.galleryCount': '5 Images',
      'proj.magang.galleryAria': '5 project images',
      'proj.magang.badge': 'UI/UX Design · Independent Internship',
      'proj.magang.title': 'UI/UX Design Revamp of SILOBA Web System at East Java Provincial Health Office',
      'proj.magang.desc': 'Complete interface redesign of the regional pharmaceutical allocation & distribution portal (11 user & admin screens), introducing fiscal-year and health-program filters driven by User-Centered Design.',
      'proj.magang.extLabel': 'Open Figma',
      'proj.magang.extAria': 'Open SILOBA Figma Design',

      'proj.sinta4.cardAria': 'Open details for Sinta 4 Journal Publication',
      'proj.sinta4.imgAlt': 'Potato Leaf Dataset Variation Exploration',
      'proj.sinta4.galleryCount': '4 Images',
      'proj.sinta4.galleryAria': '4 project images',
      'proj.sinta4.badge': 'Research & Publication · Sinta 4 Journal',
      'proj.sinta4.desc': 'Comparative empirical study of stratified dataset split ratios across 4,988 images. The 70:15:15 ratio achieved peak accuracy of 96.80% (mean 96.53 ± 0.35%). Published in Bit-Tech Vol. 9 No. 1 (August 2026).',
      'proj.sinta4.extLabel': 'Open Journal (DOI)',
      'proj.sinta4.extAria': 'Open Bit-Tech Journal DOI',

      'proj.santika.cardAria': 'Open details for SANTIKA 2024 Conference Paper',
      'proj.santika.imgAlt': 'ResNet50 Potato Leaf Image Augmentation',
      'proj.santika.galleryCount': '3 Images',
      'proj.santika.galleryAria': '3 project images',
      'proj.santika.badge': 'Paper Presenter · SANTIKA 2024',
      'proj.santika.title': 'Potato Leaf Disease Classification Using ResNet50 Transfer Learning',
      'proj.santika.descHtml': 'Early comparative study of potato leaf pathology classification utilizing ResNet50 transfer learning with a Dual Pooling head (GAP + GMP) and minority-class oversampling. Presented as a <strong>Conference Paper Presenter at SANTIKA 2024</strong>.',
      'proj.santika.tag1': 'SANTIKA Presenter',
      'proj.santika.detailLabel': 'View Presenter Details',

      'proj.undangan.cardAria': 'Open details for Online Wedding Invitation Project',
      'proj.undangan.imgAlt': 'Jihan & Ilham Digital Wedding Invitation Cover',
      'proj.undangan.galleryCount': '4 Images',
      'proj.undangan.galleryAria': '4 project images',
      'proj.undangan.badge': 'Web Development · Digital Invitation',
      'proj.undangan.title': 'Online Wedding Invitation — Jihan & Ilham',
      'proj.undangan.desc': 'Mobile-first interactive digital wedding invitation website crafted for my elder sister\'s wedding. Features animated falling petals, highlight video, live countdown timer, interactive venue maps, and real-time RSVP via Firebase Firestore.',
      'proj.undangan.extLabel': 'Visit Website',
      'proj.undangan.extAria': 'Visit Jihan & Ilham Wedding Invitation Website',

      // 03 / Skills
      'skills.label': '03 / Skills',
      'skills.title': 'Skills & Competencies',
      'skills.htmlSemantic': 'Semantic HTML5',
      'skills.cloudDb': 'Cloud Database Integration (Firebase Realtime Database/Firestore & Google Sheets)',
      'skills.softSubtitle': 'Work Ethic & Personal Values',
      'skills.soft1': 'Logical Thinking',
      'skills.soft2': 'Analytical',
      'skills.soft3': 'Critical Thinking',
      'skills.soft4': 'Communicative',
      'skills.soft5': 'Honesty',
      'skills.soft6': 'Accountability',
      'skills.soft7': 'Adaptability',
      'skills.soft8': 'Integrity',
      'skills.otherSubtitle': 'Supporting Tools & Software',

      // 04 / Experience
      'exp.label': '04 / Experience',
      'exp.title': 'Education & Experience',
      'exp.edu.period': 'August 2021 — July 2026',
      'exp.edu.title': 'Bachelor of Informatics (S.Kom.) — Informatics Engineering',
      'exp.edu.subtitle': 'Universitas Pembangunan Nasional "Veteran" Jawa Timur, Surabaya',
      'exp.edu.descHtml': 'Graduated with a Cumulative GPA of <strong>3.82 / 4.00</strong> (Fresh Graduate). Produced an undergraduate thesis on MobileNetV3-Small transfer learning for potato leaf classification, resulting in a Sinta 4 accredited national journal paper and a SANTIKA conference publication.',
      'exp.intern.period': 'July 2024 — August 2024',
      'exp.intern.title': 'UI/UX Designer — Independent Internship',
      'exp.intern.subtitle': 'East Java Provincial Health Office, Surabaya',
      'exp.intern.desc': 'Designed an 11-page High-Fidelity interactive Figma prototype for the SILOBA pharmaceutical allocation system. Successfully integrated dynamic fiscal-year & health-program filters and streamlined medication request workflows across 38 regional Health Offices.',
      'exp.bangkit.period': 'August 2023 — December 2023',
      'exp.bangkit.title': 'Cloud Computing Learning Path — MSIB Independent Study',
      'exp.bangkit.subtitle': 'Bangkit Academy by Google, GoTo, Traveloka',
      'exp.bangkit.desc': 'Completed an intensive 900+ hour cloud computing training program guided by industry experts. Mastered Google Cloud Platform architecture, RESTful API engineering with Node.js/Hapi, and collaborative team capstone project delivery.',

      // 05 / Certificates
      'cert.label': '05 / Credentials',
      'cert.title': 'Official Certificates',
      'cert.verify': 'Verify Credential',
      'cert.bnsp.aria': 'Enlarge BNSP Junior Web Programmer Certificate',
      'cert.bnsp.alt': 'BNSP Junior Web Programmer Competence Certificate',
      'cert.bnsp.caption': 'Certificate of Competence: Junior Web Programmer — BNSP / LSP UPN Veteran Jawa Timur (October 2025)',
      'cert.bnsp.meta': 'BNSP / LSP UPN Veteran East Java · 2025',
      'cert.bangkit.aria': 'Enlarge Bangkit Academy Cloud Computing Certificate',
      'cert.bangkit.alt': 'Bangkit Academy Cloud Computing Learning Path Certificate',
      'cert.bangkit.caption': 'Bangkit Academy 2023 — Cloud Computing Learning Path by Google, GoTo, Traveloka (January 2024)',
      'cert.bisa.aria': 'Enlarge BISA AI Academy Basic Excel Certificate',
      'cert.bisa.alt': 'BISA AI Academy Basic Excel Certificate',
      'cert.bisa.caption': 'Asynchronous Training: Basic Excel — LKP BISA AI Academy (November 2026)',
      'cert.gcp.aria': 'Enlarge Becoming a Google Cloud Engineer Certificate',
      'cert.gcp.alt': 'Becoming a Google Cloud Engineer Certificate',
      'cert.gcp.caption': 'Becoming a Google Cloud Engineer — Dicoding Academy (November 2023)',
      'cert.gcp.name': 'Becoming a Google Cloud Engineer',
      'cert.gcp.linkAria': 'Verify Credential: Becoming a Google Cloud Engineer',
      'cert.backend.aria': 'Enlarge Back-End with Google Cloud Certificate',
      'cert.backend.alt': 'Back-End Applications for Beginners with Google Cloud Certificate',
      'cert.backend.caption': 'Building Back-End Applications for Beginners with Google Cloud — Dicoding Academy (October 2023)',
      'cert.backend.name': 'Back-End Applications for Beginners (Google Cloud)',
      'cert.backend.linkAria': 'Verify Credential: Back-End Applications for Beginners with Google Cloud',
      'cert.js.aria': 'Enlarge JavaScript Programming Fundamentals Certificate',
      'cert.js.alt': 'JavaScript Programming Fundamentals Certificate',
      'cert.js.caption': 'JavaScript Programming Fundamentals (AWS Validated) — Dicoding Academy (September 2023)',
      'cert.js.name': 'JavaScript Programming Fundamentals',
      'cert.js.meta': 'Dicoding Academy (AWS Validated) · 2023',
      'cert.js.linkAria': 'Verify Credential: JavaScript Programming Fundamentals',
      'cert.web.aria': 'Enlarge Web Programming Fundamentals Certificate',
      'cert.web.alt': 'Web Programming Fundamentals Certificate',
      'cert.web.caption': 'Web Programming Fundamentals — Dicoding Academy (September 2023)',
      'cert.web.name': 'Web Programming Fundamentals',
      'cert.web.linkAria': 'Verify Credential: Web Programming Fundamentals',

      // 06 / Interests
      'int.label': '06 / Interests & Hobbies',
      'int.title': 'Beyond Computers & Research',
      'int.hobiBadge': '01 / Hobbies',
      'int.hobiTitle': 'Hobbies & Recreation',
      'int.hobiDesc': 'Regular activities that keep me physically active, sharpen physical focus, and refresh my mind.',
      'int.h1': 'Badminton',
      'int.h2': 'Gaming',
      'int.h3': 'Watching Movies',
      'int.h4': 'Playing with Pets',
      'int.h5': 'Workout',
      'int.h6': 'Jogging',
      'int.minatBadge': '02 / Personal Interests',
      'int.minatTitle': 'Interests & Knowledge Exploration',
      'int.minatDesc': 'Fields of study I continuously explore to broaden my perspective and inner clarity.',
      'int.m1': 'Technology & AI',
      'int.m2': 'Health & Wellness',
      'int.m3': 'Psychology',
      'int.m4': 'Spirituality & Religious Values',

      // 07 / Contact & Footer
      'contact.label': '07 / Contact',
      'contact.title': 'Let\'s Connect',
      'contact.text': 'I am open to full-time career opportunities, freelance projects, and research collaborations in Machine Learning, UI/UX Design, and Web Development. Feel free to reach out via email or connect through LinkedIn.',
      'contact.location': 'East Java, Indonesia',
      'contact.sendEmail': 'Send Email',
      'footer.text': '© 2026 Muhammad Ahsanur Rafi · Crafted with Minimalist Tech Elegance principles.',

      // Modal, Lightbox & Command Palette
      'modal.aria': 'Project Details',
      'modal.closeAria': 'Close modal window',
      'modal.prevAria': 'Previous image',
      'modal.prevTitle': 'Previous image (Left Arrow)',
      'modal.nextAria': 'Next image',
      'modal.nextTitle': 'Next image (Right Arrow)',
      'modal.stageAria': 'Project image preview (Click to expand fullscreen)',
      'modal.thumbsAria': 'Project image thumbnails list',
      'modal.zoomHint': 'Zoom',
      'modal.secProblem': 'Problem Statement',
      'modal.secSolution': 'Implemented Solutions',
      'modal.secProcess': 'Development Process',
      'modal.secTools': 'Tools & Technology',
      'modal.secResults': 'Results & Metrics',
      'modal.defaultLink': 'Open Link',
      'lightbox.aria': 'View Full Certificate',
      'lightbox.closeAria': 'Close certificate viewer',
      'cmd.aria': 'Quick Navigation (Command Palette)',
      'cmd.placeholder': 'Search sections or projects... (e.g. Thesis, CV, Skills, Indonesia)',
      'cmd.inputAria': 'Type to search',
      'cmd.closeAria': 'Close Command Palette',
      'cmd.footerHtml': 'Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate &middot; <kbd>↵</kbd> to open &middot; <kbd>ESC</kbd> to close'
    }
  };

  const projectsDataByLang = {
    id: {
      'skripsi': {
        title: 'Potato Leaf Disease Classification Using Transfer Learning Based MobileNetV3Small Architecture',
        category: 'Machine Learning · Skripsi S1',
        period: 'Tugas Akhir Skripsi (2026)',
        image: 'assets/img/projects/skripsi-p106-0.png',
        gallery: [
          {
            src: 'assets/img/projects/skripsi-samples.jpg',
            webp: 'assets/img/projects/skripsi-samples.webp',
            alt: 'Sampel Dataset Citra Daun Kentang (Early Blight, Late Blight, Healthy)',
            caption: 'Sampel Citra Daun Kentang: Early Blight (kiri), Late Blight (tengah), dan Healthy (kanan) dari total 7.573 citra.'
          },
          {
            src: 'assets/img/projects/skripsi-flow.jpg',
            webp: 'assets/img/projects/skripsi-flow.webp',
            alt: 'Diagram Alur Penelitian Klasifikasi Deep Learning MobileNetV3-Small',
            caption: 'Diagram Alur Metodologi Penelitian: Preprocessing, Partisi Stratified, Two-Phase Transfer Learning, & Evaluasi.'
          },
          {
            src: 'assets/img/projects/skripsi-curves.jpg',
            webp: 'assets/img/projects/skripsi-curves.webp',
            alt: 'Kurva Evaluasi Training dan Validation Accuracy serta Loss',
            caption: 'Grafik Konvergensi Akurasi dan Loss selama Fase Feature Extraction & Fine-Tuning 40 Layer Teratas.'
          },
          {
            src: 'assets/img/projects/skripsi-cm-internal.jpg',
            webp: 'assets/img/projects/skripsi-cm-internal.webp',
            alt: 'Confusion Matrix Evaluasi Data Uji Internal (Akurasi 98.15%)',
            caption: 'Confusion Matrix Pengujian Internal (757 Citra Uji): Akurasi 98.15%, Macro F1-Score 0.9815, Loss 0.0458.'
          },
          {
            src: 'assets/img/projects/skripsi-cm-external.jpg',
            webp: 'assets/img/projects/skripsi-cm-external.webp',
            alt: 'Confusion Matrix Evaluasi Cross-Dataset Domain Shift (Akurasi 84.67%)',
            caption: 'Confusion Matrix Uji Ketahanan Domain Shift (600 Citra Independen Lingkungan Nyata): Akurasi 84.67%.'
          }
        ],
        link: 'https://repository.upnjatim.ac.id/id/eprint/57961',
        linkLabel: 'Buka Repositori Skripsi (UPN Jatim)',
        problem: [
          'Penyakit Early Blight (Alternaria solani) dan Late Blight (Phytophthora infestans) pada daun kentang merupakan ancaman patogen serius yang sering memicu gagal panen massal.',
          'Diagnosis visual konvensional di lapangan membutuhkan pakar agronomi, lambat, dan rentan bias subjektif.',
          'Model CNN konvensional (seperti VGG atau ResNet) memiliki parameter masif puluhan juta dan ukuran berkas sangat besar, sehingga sulit dan lambat diterapkan pada perangkat mobile atau edge computing berdaya rendah.',
          'Tantangan fenomena domain shift di mana model kehilangan akurasi ketika diuji pada citra lapangan nyata dengan pencahayaan dan latar belakang berbeda.'
        ],
        solution: [
          'Merancang sistem klasifikasi berbasis deep learning menggunakan arsitektur mutakhir MobileNetV3-Small yang dioptimalkan secara terstruktur.',
          'Menerapkan transfer learning dua fase: Feature Extraction dengan membekukan backbone, dilanjutkan Fine-Tuning 40 layer konvolusi teratas.',
          'Mengimplementasikan optimasi hyperparameter otomatis dengan Bayesian Optimization via Keras Tuner (20 trials) untuk menemukan kombinasi parameter terbaik.',
          'Menerapkan Dynamic Data Augmentation (Gaussian Blur, Gaussian Noise, variasi kecerahan adaptif) untuk meningkatkan ketahanan model terhadap noise citra lingkungan luar.',
          'Mencapai bobot model ultra-ringan hanya 940.851 parameter (3,59 MB) dengan akurasi pengujian internal 98.15%.'
        ],
        process: [
          { title: 'Kurasi & Preprocessing Dataset', desc: 'Menggabungkan 7.573 citra daun kentang seimbang dari dataset publik Kaggle (Early Blight: 2.529, Late Blight: 2.524, Healthy: 2.520). Normalisasi piksel ke skala [-1.0, 1.0] sesuai standardisasi resmi ImageNet MobileNetV3.' },
          { title: 'Studi Ablasi Partisi & Pasangan Optimizer', desc: 'Menguji proporsi dataset (80:10:10, 70:15:15, 60:20:20) serta membandingkan performa kombinasi optimizer Adam vs SGD Nesterov untuk memastikan stabilitas konvergensi loss.' },
          { title: 'Perancangan Custom Head', desc: 'Mengintegrasikan GlobalAveragePooling2D, Dropout (0.1), dan layer klasifikasi Dense(3, Softmax).' },
          { title: 'Bayesian Hyperparameter Tuning', desc: 'Menjalankan 20 trial Bayesian Optimization untuk menemukan nilai optimal learning rate, batch size (16), dropout rate, dan jumlah layer yang di-unfreeze (40 layer).' },
          { title: 'Pelatihan Two-Phase Transfer Learning', desc: 'Fase 1 melatih head baru dengan Adam (LR 0.005), Fase 2 unfreeze 40 layer teratas dengan SGD Nesterov (LR 1e-4, momentum 0.9) dan membekukan layer BatchNorm.' },
          { title: 'Evaluasi & Domain Shift Testing', desc: 'Pengujian internal 757 citra menghasilkan akurasi 98.15% (Loss 0.0458, Macro F1 0.9815). Dilanjutkan cross-dataset testing pada 600 citra independen (akurasi 84.67%) untuk menganalisis efek pergeseran domain lingkungan nyata.' }
        ],
        tools: ['Python 3', 'TensorFlow 2.20', 'Keras 3.13', 'Scikit-Learn', 'OpenCV', 'NumPy', 'Matplotlib', 'Seaborn', 'Kaggle GPU (Tesla P100)'],
        results: 'Akurasi internal 98.15% dengan Macro F1-Score 0.9815 dan test loss 0.0458. Model hanya berukuran 3,59 MB (940.851 parameter), menjadikannya sangat siap untuk diimplementasikan ke sistem embedded / mobile monitoring petani kentang.'
      },
      'magang': {
        title: 'Pembaruan Desain UI/UX Website SILOBA di Dinas Kesehatan Provinsi Jawa Timur',
        category: 'UI/UX Design · Magang Mandiri',
        period: 'Juli – Agustus 2024 (1 Bulan)',
        image: 'assets/img/projects/magang-p51-0.jpg',
        gallery: [
          {
            src: 'assets/img/projects/magang-landing.jpg',
            webp: 'assets/img/projects/magang-landing.webp',
            alt: 'Desain High-Fidelity Landing Page Website SILOBA Dinkes Jatim',
            caption: 'Purwarupa High-Fidelity Beranda SILOBA dengan Desain Modern, Hero Section & Akses Cepat Layanan Dinkes.'
          },
          {
            src: 'assets/img/projects/magang-alokasi.jpg',
            webp: 'assets/img/projects/magang-alokasi.webp',
            alt: 'Halaman Alokasi Obat SILOBA dengan Fitur Filter Dinamis',
            caption: 'Fitur Baru Filter Dinamis Alokasi Obat berdasarkan Tahun Anggaran dan Program Kesehatan untuk 38 Kab/Kota.'
          },
          {
            src: 'assets/img/projects/magang-permintaan.jpg',
            webp: 'assets/img/projects/magang-permintaan.webp',
            alt: 'Formulir Permintaan Obat & Upload Surat Pengantar PDF',
            caption: 'Digitalisasi Formulir Pengajuan Permintaan Obat ke Dinkes Provinsi beserta Unggah Surat Pengantar PDF.'
          },
          {
            src: 'assets/img/projects/magang-pengambilan.jpg',
            webp: 'assets/img/projects/magang-pengambilan.webp',
            alt: 'Halaman Surat Bukti Pengambilan / Penjemputan Obat',
            caption: 'Antarmuka Konfirmasi Surat Bukti Pengambilan Obat Fisik oleh Petugas Farmasi Kabupaten/Kota.'
          },
          {
            src: 'assets/img/projects/magang-admin-input.jpg',
            webp: 'assets/img/projects/magang-admin-input.webp',
            alt: 'Dashboard Administrator SILOBA: Input & Rekapitulasi Alokasi Obat',
            caption: 'Dashboard Pengelola SILOBA Dinkes Jatim: Modul Input Alokasi Manual dan Rekapitulasi Kuota Obat Tahunan.'
          }
        ],
        link: 'https://www.figma.com/design/SQS2vtr7LMSkYQArgHfhKe/pkl-siloba?node-id=0-1&t=92Ai07pxTyOnAha1-1',
        linkLabel: 'Buka Desain di Figma',
        problem: [
          'Website SILOBA (Sistem Informasi Alokasi Obat) versi lama milik Dinas Kesehatan Provinsi Jawa Timur memiliki navigasi yang tidak intuitif dan informasi yang tidak terstruktur.',
          'Alur pengajuan dan konfirmasi permintaan obat antar instansi masih mengandalkan koordinasi via pesan WhatsApp manual, yang menyebabkan inefisiensi pencatatan dan lambatnya alur distribusi ke 38 Kabupaten/Kota.',
          'Tidak tersedianya fitur filter penyaringan alokasi obat berdasarkan tahun anggaran maupun program kesehatan tertentu.',
          'Antarmuka lama belum responsif, penempatan tombol rawan bug/kesalahan klik, dan dashboard admin belum menyediakan rekapitulasi data otomatis.'
        ],
        solution: [
          'Meredesain menyeluruh pengalaman pengguna (UX) dan antarmuka visual (UI) website SILOBA dengan metodologi User-Centered Design (UCD) dan pendekatan Agile.',
          'Membagi sistem ke dalam dua peran utama dengan antarmuka terdedikasi: Sisi Pengguna (Dinkes Kab/Kota) dan Sisi Administrator (Dinkes Provinsi).',
          'Menginovasikan fitur baru filter data alokasi obat dinamis berdasarkan tahun anggaran dan program kesehatan.',
          'Merancang alur digitalisasi permohonan obat dengan unggah Surat Pengantar resmi berformat PDF serta modul upload Excel otomatis untuk pembaruan kuota alokasi oleh admin.',
          'Membangun purwarupa interaktif High-Fidelity (11 halaman lengkap) di Figma dengan Auto-Layout, sistem komponen varian, dan layout grid yang konsisten.'
        ],
        process: [
          { title: 'Riset Pengguna & Analisis Kebutuhan', desc: 'Wawancara langsung dan observasi alur kerja pengelola farmasi Dinkes Kab/Kota dan administrator SILOBA Dinkes Provinsi Jawa Timur untuk memetakan pain points dan batasan teknis.' },
          { title: 'Pemodelan Sistem & Diagram UML', desc: 'Menyusun Use Case Diagram untuk aktor Pengguna dan Admin serta Activity Diagram pemetaan alur permohonan dan pengambilan obat.' },
          { title: 'Perancangan Wireframe (Lo-Fi)', desc: 'Membuat sketsa tata letak antarmuka awal untuk mengevaluasi susunan navigasi, hierarki formulir pengajuan, dan tabel riwayat alokasi obat.' },
          { title: 'Desain High-Fidelity & Prototyping (Figma)', desc: 'Membangun purwarupa interaktif 11 halaman (Landing, Login, Alokasi Obat, Permintaan Obat, Riwayat Permintaan, Pengambilan Obat, Riwayat Pengambilan, serta halaman Admin: Upload Excel, Manajemen Alokasi, Verifikasi Permintaan, Verifikasi Penjemputan).' },
          { title: 'Evaluasi Iteratif & Serah Terima Desain', desc: 'Melakukan sesi peninjauan berkala bersama pembimbing lapangan (administrator SILOBA) untuk menyempurnakan fitur dan memastikan prototipe selaras dengan rencana pengembangan sistem Dinkes Jatim.' }
        ],
        tools: ['Figma', 'Auto-Layout', 'Component Variants', 'Interactive Prototyping', 'Grid System', 'User-Centered Design (UCD)', 'Use Case & Activity Diagrams'],
        results: 'Berhasil menyelesaikan purwarupa Hi-Fi interaktif 11 halaman website SILOBA dalam waktu 1 bulan. Desain mendapat apresiasi dari mentor administrator SILOBA dan masuk ke tahap revisi rencana implementasi digitalisasi logistik farmasi Pemprov Jawa Timur.'
      },
      'jurnal-sinta4': {
        title: 'Potato Leaf Disease Classification Using MobileNetV3Small Transfer Learning with Dataset Split Ratio Comparison',
        category: 'Riset & Publikasi · Jurnal Sinta 4',
        period: 'Agustus 2026',
        image: 'assets/img/projects/skripsi-p66-0.jpeg',
        gallery: [
          {
            src: 'assets/img/projects/sinta4-dataset.jpg',
            webp: 'assets/img/projects/sinta4-dataset.webp',
            alt: 'Karakteristik & Distribusi Dataset 4.988 Citra Daun Kentang',
            caption: 'Distribusi dan Karakteristik 4.988 Citra Daun Kentang (Early Blight: 1.828, Late Blight: 1.624, Healthy: 1.536).'
          },
          {
            src: 'assets/img/projects/sinta4-flow.jpg',
            webp: 'assets/img/projects/sinta4-flow.webp',
            alt: 'Diagram Alur Eksperimen Rasio Split Dataset',
            caption: 'Metodologi Komparasi 3 Skenario Partisi (60:20:20, 70:15:15, 80:10:10) dengan 3 Kali Repetisi Independen.'
          },
          {
            src: 'assets/img/projects/sinta4-cm.jpg',
            webp: 'assets/img/projects/sinta4-cm.webp',
            alt: 'Confusion Matrix Partisi Optimal 70:15:15',
            caption: 'Confusion Matrix Skenario Optimal Rasio 70:15:15 dengan Akurasi Puncak 96.80% (Presisi Late Blight 100%).'
          },
          {
            src: 'assets/img/projects/sinta4-eval.jpg',
            webp: 'assets/img/projects/sinta4-eval.webp',
            alt: 'Tabel Evaluasi Komparasi Metrik dan Uji Stabilitas',
            caption: 'Hasil Komparasi Statistik (Mean ± Std Dev) Akurasi, Precision, Recall, dan F1-Score Antar Skenario Partisi.'
          }
        ],
        link: 'https://doi.org/10.32877/bt.v9i1.4138',
        linkLabel: 'Buka Jurnal (DOI: 10.32877/bt.v9i1.4138)',
        problem: [
          'Proporsi partisi data pelatihan, validasi, dan pengujian sering kali ditentukan secara acak tanpa pembuktian empiris dampaknya terhadap performa arsitektur transfer learning.',
          'Dibutuhkan pemahaman empiris mendalam mengenai rasio split data yang paling konsisten dan tahan terhadap variasi random seed pada model klasifikasi tanaman berbobot ringan.'
        ],
        solution: [
          'Melakukan investigasi eksperimental terhadap 3 skenario partisi berstrata: 60:20:20, 70:15:15, dan 80:10:10 pada 4.988 citra daun kentang.',
          'Masing-masing skenario diuji 3 kali repetisi independen dengan random seed berbeda untuk mendapatkan data statistik yang reliabel (mean dan standard deviation).',
          'Menggunakan arsitektur MobileNetV3Small transfer learning dua fase untuk mengevaluasi generalisasi akurasi dan metrik F1-Score.'
        ],
        process: [
          { title: 'Pengolahan Data Berstrata', desc: 'Mempersiapkan dataset 4.988 citra (Early Blight: 1.828, Late Blight: 1.624, Healthy: 1.536) dengan teknik stratified splitting.' },
          { title: 'Eksperimen Repetisi 3-Run', desc: 'Melatih model MobileNetV3Small pada setiap partisi sebanyak 3 kali percobaan berulang secara independen.' },
          { title: 'Analisis Statistik Performa', desc: 'Membandingkan metrik akurasi, presisi, recall, dan f1-score secara komparatif untuk setiap kelas penyakit.' }
        ],
        tools: ['Python', 'TensorFlow', 'Keras', 'MobileNetV3Small', 'Stratified Splitting', 'Statistical Evaluation'],
        results: 'Partisi 70:15:15 terbukti menghasilkan akurasi rata-rata tertinggi yaitu 96.53 ± 0.35% dengan puncak akurasi single-run mencapai 96.80% dan nilai presisi 100% pada kelas Late Blight. Artikel diterbitkan pada Jurnal Bit-Tech Vol. 9 No. 1 (Agustus 2026).'
      },
      'artikel-santika': {
        title: 'Klasifikasi Penyakit Daun Kentang Menggunakan Metode ResNet50',
        category: 'Riset & Publikasi · SANTIKA 2024',
        period: 'Tahun 2024 (Presenter / Pemakalah Ilmiah)',
        image: 'assets/img/projects/skripsi-p56-0.jpeg',
        gallery: [
          {
            src: 'assets/img/projects/santika-flow.jpg',
            webp: 'assets/img/projects/santika-flow.webp',
            alt: 'Diagram Alur Penelitian ResNet-50 dengan Dual Pooling',
            caption: 'Alur Riset Klasifikasi ResNet-50: Oversampling Citra Sehat, Custom Head Dual Pooling (GAP + GMP), & Fine-Tuning.'
          },
          {
            src: 'assets/img/projects/santika-curves.jpg',
            webp: 'assets/img/projects/santika-curves.webp',
            alt: 'Kurva Akurasi dan Loss Pelatihan ResNet-50 di Google Colab T4',
            caption: 'Kurva Akurasi Pelatihan Feature Extraction (40 Epoch) dan Fine-Tuning (30 Epoch) Menggunakan Akselerasi GPU T4.'
          },
          {
            src: 'assets/img/projects/santika-cm.jpg',
            webp: 'assets/img/projects/santika-cm.webp',
            alt: 'Confusion Matrix Evaluasi ResNet-50 pada 405 Citra Uji',
            caption: 'Confusion Matrix Uji ResNet-50 (Akurasi 82.72%, Early Blight F1-Score 0.8822) Dipresentasikan di Forum SANTIKA 2024.'
          }
        ],
        link: null,
        linkLabel: null,
        problem: [
          'Tantangan ketidakseimbangan jumlah data (class imbalance) antara citra daun sehat dan citra daun berpenyakit pada dataset publik PLD.',
          'Kebutuhan eksplorasi performa arsitektur residual network (ResNet50) dalam mengekstrak fitur patologi daun kentang sebelum melangkah ke arsitektur mobile yang lebih ringan.'
        ],
        solution: [
          'Menerapkan teknik oversampling pada kelas minoritas (Healthy) untuk menyeimbangkan representasi kelas data latih.',
          'Merancang custom classification head dengan mekanisme Dual Pooling (menggabungkan Global Average Pooling dan Global Max Pooling) untuk menangkap fitur latar global sekaligus fitur lesi penyakit spesifik.',
          'Menerapkan transfer learning dua fase dengan regularisasi Dropout dan Label Smoothing.'
        ],
        process: [
          { title: 'Oversampling Citra Daun Sehat', desc: 'Menambah 487 sampel citra daun sehat yang diaugmentasi sehingga jumlah kelas seimbang di angka 1.303 sampel.' },
          { title: 'Perancangan Head Dual Pooling', desc: 'Menggabungkan GAP dan GMP yang disambungkan ke dense layer 512 dan 256 sebelum layer output softmax.' },
          { title: 'Pelatihan GPU Google Colab', desc: 'Pelatihan fase Feature Extraction 40 epoch dan Fine-Tuning 30 epoch menggunakan akselerasi GPU NVIDIA T4.' },
          { title: 'Presentasi Forum Seminar Nasional', desc: 'Mempresentasikan hasil temuan dan naskah ilmiah sebagai Presenter / Pemakalah pada Seminar Nasional Informatika Bela Negara (SANTIKA) Volume 4.' }
        ],
        tools: ['Python', 'TensorFlow', 'Keras', 'ResNet50', 'Dual Pooling (GAP+GMP)', 'Google Colab GPU T4'],
        results: 'Mencapai akurasi pengujian 82.72% pada 405 citra uji dengan performa tertinggi pada kelas Early Blight (F1-Score 0.8822). Penulis bertindak langsung sebagai Presenter / Pemakalah Artikel Ilmiah pada seminar nasional SANTIKA 2024.'
      },
      'undangan-online': {
        title: 'Undangan Pernikahan Online — Jihan & Ilham',
        category: 'Web Development · Undangan Digital',
        period: 'November 2026',
        image: 'assets/img/projects/undangan-ss-cover.jpg',
        gallery: [
          {
            src: 'assets/img/projects/undangan-ss-cover.jpg',
            alt: 'Cover Undangan Pernikahan Jihan & Ilham — Halaman Pembuka',
            caption: 'Halaman cover undangan dengan ilustrasi mempelai bergaya Jawa elegan, tipografi gold, dan tombol "Buka Undangan". Nama tamu dipersonalisasi otomatis dari URL (?to=NamaTamu).'
          },
          {
            src: 'assets/img/projects/undangan-ss-couple.jpg',
            alt: 'Section Foto Pasangan, Kutipan Al-Quran & Hitung Mundur Hari-H',
            caption: 'Section "Menuju Hari Istimewa" menampilkan foto pasangan ilustrasi dalam bingkai emas, kutipan ayat Al-Qur\'an QS. Ar-Rum: 21, dan hitung mundur hari menuju pernikahan.'
          },
          {
            src: 'assets/img/projects/undangan-ss-location.jpg',
            alt: 'Jadwal Akad & Resepsi dengan Tombol Navigasi Google Maps dan Waze',
            caption: 'Detail jadwal Akad Nikah (06.30–08.00 WIB) dan Resepsi (11.00–13.00 WIB) di Gedung Sasana Praja Ponorogo, lengkap tombol navigasi langsung via Google Maps & Waze.'
          },
          {
            src: 'assets/img/projects/undangan-ss-rsvp.jpg',
            alt: 'Form RSVP Konfirmasi Kehadiran Tamu berbasis Firebase Firestore',
            caption: 'Form RSVP digital real-time berbasis Firebase Firestore. Tamu mengisi nama, jumlah anggota, dan status kehadiran. Tersedia opsi pengiriman pengingat H-1 via WhatsApp.'
          }
        ],
        link: 'https://jihanilham.online/?to=Tamu',
        linkLabel: 'Buka Website Undangan',
        problem: [
          'Proyek ini dibuat khusus sebagai hadiah untuk pernikahan kakak kandung sendiri, Jihan Ulya Ulinnuha, yang menikah pada 21 November 2026.',
          'Undangan pernikahan fisik memiliki keterbatasan jangkauan karena tidak dapat menjangkau tamu undangan yang berada di luar kota maupun mancanegara secara efisien.',
          'Konfirmasi kehadiran tamu (RSVP) secara konvensional memerlukan pengumpulan manual via pesan WhatsApp yang tidak terstruktur dan sulit direkap.',
          'Tidak ada cara interaktif untuk menampilkan informasi acara (lokasi, jadwal, ucapan selamat) yang dapat diakses kapan saja dari smartphone tamu.',
          'Keterbatasan halaman undangan fisik tidak bisa memuat video highlight, musik latar, peta navigasi langsung, maupun buku tamu digital.'
        ],
        solution: [
          'Membangun website undangan pernikahan digital yang sepenuhnya mobile-first untuk kakak kandung, dapat dibagikan via tautan WhatsApp dengan nama tamu yang dipersonalisasi otomatis melalui URL parameter (?to=NamaTamu).',
          'Mengintegrasikan sistem RSVP real-time menggunakan Firebase Firestore, sehingga tamu cukup mengisi form konfirmasi kehadiran dan data langsung tersimpan di database cloud.',
          'Menambahkan fitur generator tautan tamu (generator-tamu.html) yang memungkinkan pencetakan 100+ tautan personal sekaligus ke file Excel untuk kemudahan distribusi via WhatsApp.',
          'Menyematkan video highlight pernikahan autoplay, animasi kelopak bunga dan kupu-kupu CSS, hitungan mundur hari-H, dan integrasi musik latar dengan kontrol mute/unmute.'
        ],
        process: [
          { title: 'Desain Konsep & Tema', desc: 'Merancang tema pernikahan elegan dengan palet warna gold (#dfbe6f) dan krem, tipografi estetik serif + modern, dan ornamen bunga interaktif berbasis CSS animation untuk nuansa romantis tanpa framework berat.' },
          { title: 'Pembuatan Cover & Halaman Utama', desc: 'Membangun halaman cover fullscreen dengan foto pasangan, efek vignette kamera, animasi kupu-kupu SVG yang terbang otomatis, dan tombol "Buka Undangan" dengan efek ripple.' },
          { title: 'Integrasi Firebase Firestore (RSVP)', desc: 'Menghubungkan form konfirmasi kehadiran tamu ke Firebase Firestore. Data nama tamu, status kehadiran (Hadir / Tidak Hadir / Belum Pasti), dan jumlah anggota keluarga tersimpan secara real-time.' },
          { title: 'Generator Tautan Tamu (Excel Export)', desc: 'Membangun tool generator-tamu.html yang membaca daftar nama dari input, menghasilkan URL personal (?to=NamaTamu) untuk setiap tamu, dan mengekspor daftar ke file Excel (.xlsx) untuk mempermudah blast WhatsApp massal.' },
          { title: 'Optimasi Mobile & Performa', desc: 'Semua gambar dioptimalkan, video header menggunakan atribut playsinline & muted untuk autoplay di iOS Safari. Scroll reveal animation, dark/light mode toggle, dan progress bar disertakan untuk pengalaman membaca yang nyaman.' }
        ],
        tools: ['HTML5', 'CSS3 (Animasi Kelopak & Kupu-kupu)', 'Vanilla JavaScript', 'Firebase Firestore', 'Google Maps Embed', 'SheetJS (Excel Export)', 'Mobile-First Design'],
        results: 'Website undangan berhasil digunakan untuk pernikahan kakak kandung, Jihan Ulya Ulinnuha & Ilham Aulia Majid, pada 21 November 2026. Ratusan tamu mengakses undangan via tautan personal WhatsApp. RSVP digital terkumpul real-time di Firestore. Website masih aktif dan dapat diakses di jihanilham.online.'
      }
    },

    en: {
      'skripsi': {
        title: 'Potato Leaf Disease Classification Using Transfer Learning Based MobileNetV3Small Architecture',
        category: 'Machine Learning · Undergraduate Thesis',
        period: 'Bachelor Thesis (2026)',
        image: 'assets/img/projects/skripsi-p106-0.png',
        gallery: [
          {
            src: 'assets/img/projects/skripsi-samples.jpg',
            webp: 'assets/img/projects/skripsi-samples.webp',
            alt: 'Potato Leaf Dataset Samples (Early Blight, Late Blight, Healthy)',
            caption: 'Potato Leaf Dataset Samples: Early Blight (left), Late Blight (center), and Healthy (right) across 7,573 curated images.'
          },
          {
            src: 'assets/img/projects/skripsi-flow.jpg',
            webp: 'assets/img/projects/skripsi-flow.webp',
            alt: 'MobileNetV3-Small Deep Learning Classification Research Flowchart',
            caption: 'Research Methodology Flowchart: Preprocessing, Stratified Splitting, Two-Phase Transfer Learning & Evaluation.'
          },
          {
            src: 'assets/img/projects/skripsi-curves.jpg',
            webp: 'assets/img/projects/skripsi-curves.webp',
            alt: 'Training and Validation Accuracy & Loss Convergence Curves',
            caption: 'Accuracy and Loss Convergence Curves across Feature Extraction & Fine-Tuning of Top 40 Layers.'
          },
          {
            src: 'assets/img/projects/skripsi-cm-internal.jpg',
            webp: 'assets/img/projects/skripsi-cm-internal.webp',
            alt: 'Internal Test Set Confusion Matrix (98.15% Accuracy)',
            caption: 'Internal Test Evaluation Confusion Matrix (757 Test Images): 98.15% Accuracy, 0.9815 Macro F1-Score, 0.0458 Loss.'
          },
          {
            src: 'assets/img/projects/skripsi-cm-external.jpg',
            webp: 'assets/img/projects/skripsi-cm-external.webp',
            alt: 'Cross-Dataset Domain Shift Evaluation Confusion Matrix (84.67% Accuracy)',
            caption: 'Cross-Dataset Domain Shift Robustness Test (600 Independent In-the-Wild Field Images): 84.67% Accuracy.'
          }
        ],
        link: 'https://repository.upnjatim.ac.id/id/eprint/57961',
        linkLabel: 'Open Thesis Repository (UPN Jatim)',
        problem: [
          'Early Blight (Alternaria solani) and Late Blight (Phytophthora infestans) on potato leaves are severe pathogens capable of triggering widespread crop failure.',
          'Conventional visual inspection in the field relies on agronomy experts, is slow to scale, and is prone to subjective diagnostic bias.',
          'Heavyweight CNN architectures (such as VGG or ResNet) contain tens of millions of parameters and large file footprints, making them impractical for low-power mobile or edge devices.',
          'Field deployment faces domain shift challenges where model accuracy degrades on unseen real-world images with varying lighting and complex backgrounds.'
        ],
        solution: [
          'Engineered an optimized deep learning classification pipeline built on the modern lightweight MobileNetV3-Small architecture.',
          'Executed a structured two-phase transfer learning workflow: initial Feature Extraction with a frozen backbone, followed by Fine-Tuning on the top 40 convolutional layers.',
          'Automated hyperparameter selection using Bayesian Optimization via Keras Tuner (20 trials) to discover the highest-performing configuration.',
          'Applied Dynamic Data Augmentation (Gaussian Blur, Gaussian Noise, adaptive brightness shifts) to harden the model against real-world outdoor noise.',
          'Delivered an ultra-lightweight footprint of just 940,851 parameters (3.59 MB) with 98.15% internal test accuracy.'
        ],
        process: [
          { title: 'Dataset Curation & Preprocessing', desc: 'Combined 7,573 balanced potato leaf images from public Kaggle datasets (Early Blight: 2,529, Late Blight: 2,524, Healthy: 2,520) and normalized pixel values to [-1.0, 1.0] following MobileNetV3 ImageNet standards.' },
          { title: 'Split Ratio & Optimizer Ablation Study', desc: 'Benchmarked dataset partition ratios (80:10:10, 70:15:15, 60:20:20) and compared Adam vs. SGD Nesterov convergence stability.' },
          { title: 'Custom Classification Head Design', desc: 'Integrated GlobalAveragePooling2D, Dropout (0.1), and a Dense(3, Softmax) output head.' },
          { title: 'Bayesian Hyperparameter Tuning', desc: 'Ran 20 Bayesian Optimization trials to tune optimal learning rates, batch size (16), dropout rate, and unfrozen layer depth (40 layers).' },
          { title: 'Two-Phase Transfer Learning Training', desc: 'Phase 1 trained the custom head using Adam (LR 0.005); Phase 2 unfroze the top 40 layers with SGD Nesterov (LR 1e-4, momentum 0.9) while keeping BatchNorm layers frozen.' },
          { title: 'Internal & Domain Shift Evaluation', desc: 'Evaluated on 757 internal test images achieving 98.15% accuracy (Loss 0.0458, Macro F1 0.9815), followed by cross-dataset testing on 600 independent outdoor images (84.67% accuracy) to analyze domain shift.' }
        ],
        tools: ['Python 3', 'TensorFlow 2.20', 'Keras 3.13', 'Scikit-Learn', 'OpenCV', 'NumPy', 'Matplotlib', 'Seaborn', 'Kaggle GPU (Tesla P100)'],
        results: 'Achieved 98.15% internal test accuracy with a 0.9815 Macro F1-Score and 0.0458 test loss. At only 3.59 MB (940,851 parameters), the model is highly ready for embedded or mobile agricultural monitoring apps.'
      },
      'magang': {
        title: 'UI/UX Design Revamp of SILOBA Web System at East Java Provincial Health Office',
        category: 'UI/UX Design · Independent Internship',
        period: 'July – August 2024 (1 Month)',
        image: 'assets/img/projects/magang-p51-0.jpg',
        gallery: [
          {
            src: 'assets/img/projects/magang-landing.jpg',
            webp: 'assets/img/projects/magang-landing.webp',
            alt: 'High-Fidelity Landing Page Design for SILOBA East Java Health Office',
            caption: 'High-Fidelity SILOBA Homepage Prototype featuring Modern Visual Hierarchy & Quick Service Entry Points.'
          },
          {
            src: 'assets/img/projects/magang-alokasi.jpg',
            webp: 'assets/img/projects/magang-alokasi.webp',
            alt: 'SILOBA Drug Allocation Page with Dynamic Filters',
            caption: 'New Dynamic Drug Allocation Filter by Fiscal Year and Health Program across 38 Regencies/Cities.'
          },
          {
            src: 'assets/img/projects/magang-permintaan.jpg',
            webp: 'assets/img/projects/magang-permintaan.webp',
            alt: 'Medication Request Form & Official Cover Letter PDF Upload',
            caption: 'Digitized Medication Request Submission Form with Official PDF Cover Letter Upload.'
          },
          {
            src: 'assets/img/projects/magang-pengambilan.jpg',
            webp: 'assets/img/projects/magang-pengambilan.webp',
            alt: 'Medication Pickup Receipt Verification Screen',
            caption: 'Physical Medication Pickup Confirmation & Receipt Proof Interface for Regency/City Pharmacy Staff.'
          },
          {
            src: 'assets/img/projects/magang-admin-input.jpg',
            webp: 'assets/img/projects/magang-admin-input.webp',
            alt: 'SILOBA Admin Dashboard: Allocation Input & Quota Recapitulation',
            caption: 'Provincial Administrator Dashboard: Manual Allocation Entry Module and Annual Quota Recapitulation.'
          }
        ],
        link: 'https://www.figma.com/design/SQS2vtr7LMSkYQArgHfhKe/pkl-siloba?node-id=0-1&t=92Ai07pxTyOnAha1-1',
        linkLabel: 'Open Design in Figma',
        problem: [
          'The legacy SILOBA (Pharmaceutical Allocation Information System) portal at the East Java Provincial Health Office suffered from unintuitive navigation and unstructured data presentation.',
          'Inter-agency medication request submissions and confirmations relied heavily on manual WhatsApp coordination, leading to fragmented records and distribution bottlenecks across 38 regencies/cities.',
          'No filtering capability existed to inspect medication allocations by fiscal year or specific public health programs.',
          'The legacy UI lacked responsiveness, had misclick-prone button placements, and lacked automated data recapitulation on the administrator dashboard.'
        ],
        solution: [
          'Conducted an end-to-end UX and visual UI redesign of SILOBA grounded in User-Centered Design (UCD) and Agile iteration.',
          'Architected dedicated role-based flows for User Side (Regency/City Health Offices) and Administrator Side (Provincial Health Office).',
          'Introduced dynamic data filtering for medication allocations by fiscal year and health program.',
          'Digitized request submissions with official PDF Cover Letter uploads alongside an automated Excel batch-upload workflow for administrator quota updates.',
          'Constructed a comprehensive 11-screen High-Fidelity interactive prototype in Figma using Auto-Layout, component variants, and consistent layout grids.'
        ],
        process: [
          { title: 'User Research & Requirements Analysis', desc: 'Conducted direct interviews and workflow observations with Regency/City pharmacy managers and Provincial SILOBA administrators to map pain points and technical constraints.' },
          { title: 'System Modeling & UML Diagrams', desc: 'Created Use Case Diagrams for User and Admin actors along with Activity Diagrams charting request and pickup flows.' },
          { title: 'Low-Fidelity Wireframing', desc: 'Sketched early layout wireframes to validate navigation clarity, form hierarchy, and allocation history tables.' },
          { title: 'High-Fidelity Design & Prototyping (Figma)', desc: 'Built an 11-page interactive prototype (Landing, Login, Drug Allocation, Medication Requests, Request History, Pickup Proof, Pickup History, plus Admin modules: Excel Upload, Allocation Management, Request Verification, Pickup Verification).' },
          { title: 'Iterative Review & Design Handoff', desc: 'Hosted regular feedback reviews with field mentors (SILOBA administrators) to align features with the East Java Health Office implementation roadmap.' }
        ],
        tools: ['Figma', 'Auto-Layout', 'Component Variants', 'Interactive Prototyping', 'Grid System', 'User-Centered Design (UCD)', 'Use Case & Activity Diagrams'],
        results: 'Delivered the complete 11-page High-Fidelity interactive SILOBA prototype within 1 month. The design earned commendation from SILOBA mentors and advanced into revision planning for East Java\'s digital pharmaceutical logistics rollout.'
      },
      'jurnal-sinta4': {
        title: 'Potato Leaf Disease Classification Using MobileNetV3Small Transfer Learning with Dataset Split Ratio Comparison',
        category: 'Research & Publication · Sinta 4 Journal',
        period: 'August 2026',
        image: 'assets/img/projects/skripsi-p66-0.jpeg',
        gallery: [
          {
            src: 'assets/img/projects/sinta4-dataset.jpg',
            webp: 'assets/img/projects/sinta4-dataset.webp',
            alt: 'Characteristics & Distribution of 4,988 Potato Leaf Images',
            caption: 'Class Distribution of 4,988 Potato Leaf Images (Early Blight: 1,828, Late Blight: 1,624, Healthy: 1,536).'
          },
          {
            src: 'assets/img/projects/sinta4-flow.jpg',
            webp: 'assets/img/projects/sinta4-flow.webp',
            alt: 'Dataset Split Ratio Experimental Workflow Diagram',
            caption: 'Experimental Design Comparing 3 Stratified Splits (60:20:20, 70:15:15, 80:10:10) across 3 Independent Repetitions.'
          },
          {
            src: 'assets/img/projects/sinta4-cm.jpg',
            webp: 'assets/img/projects/sinta4-cm.webp',
            alt: 'Confusion Matrix for Optimal 70:15:15 Partition',
            caption: 'Confusion Matrix for Optimal 70:15:15 Split Achieving 96.80% Peak Accuracy (100% Late Blight Precision).'
          },
          {
            src: 'assets/img/projects/sinta4-eval.jpg',
            webp: 'assets/img/projects/sinta4-eval.webp',
            alt: 'Comparative Metric Evaluation & Stability Table',
            caption: 'Statistical Performance Comparison (Mean ± Std Dev) across Accuracy, Precision, Recall, and F1-Score.'
          }
        ],
        link: 'https://doi.org/10.32877/bt.v9i1.4138',
        linkLabel: 'Open Journal (DOI: 10.32877/bt.v9i1.4138)',
        problem: [
          'Train, validation, and test split proportions are frequently chosen arbitrarily without empirical verification of their impact on transfer learning performance.',
          'An empirical benchmark was needed to pinpoint which split ratio stays most consistent and resilient against random-seed variance on lightweight crop classification models.'
        ],
        solution: [
          'Executed a controlled experimental benchmark across three stratified split ratios: 60:20:20, 70:15:15, and 80:10:10 over 4,988 potato leaf images.',
          'Evaluated every scenario across 3 independent repetitions with distinct random seeds to measure reliable statistical metrics (mean and standard deviation).',
          'Trained a two-phase MobileNetV3Small transfer learning pipeline to compare generalization accuracy and class-level F1-Scores.'
        ],
        process: [
          { title: 'Stratified Dataset Preparation', desc: 'Prepared 4,988 images (Early Blight: 1,828, Late Blight: 1,624, Healthy: 1,536) using reproducible stratified splitting.' },
          { title: '3-Run Independent Experiments', desc: 'Trained and evaluated MobileNetV3Small across 3 independent repetitions per partition scenario.' },
          { title: 'Comparative Statistical Analysis', desc: 'Benchmarked accuracy, precision, recall, F1-score, and variance across all disease categories.' }
        ],
        tools: ['Python', 'TensorFlow', 'Keras', 'MobileNetV3Small', 'Stratified Splitting', 'Statistical Evaluation'],
        results: 'The 70:15:15 partition delivered the highest mean accuracy at 96.53 ± 0.35%, reaching a single-run peak accuracy of 96.80% and 100% precision on the Late Blight class. Published in Bit-Tech Journal Vol. 9 No. 1 (August 2026).'
      },
      'artikel-santika': {
        title: 'Potato Leaf Disease Classification Using ResNet50 Transfer Learning',
        category: 'Research & Publication · SANTIKA 2024',
        period: '2024 (Paper Presenter)',
        image: 'assets/img/projects/skripsi-p56-0.jpeg',
        gallery: [
          {
            src: 'assets/img/projects/santika-flow.jpg',
            webp: 'assets/img/projects/santika-flow.webp',
            alt: 'ResNet-50 Dual Pooling Research Workflow Diagram',
            caption: 'ResNet-50 Research Pipeline: Healthy Class Oversampling, Custom Dual Pooling Head (GAP + GMP) & Fine-Tuning.'
          },
          {
            src: 'assets/img/projects/santika-curves.jpg',
            webp: 'assets/img/projects/santika-curves.webp',
            alt: 'ResNet-50 Training Accuracy and Loss Curves on Google Colab T4',
            caption: 'Training Curves across Feature Extraction (40 Epochs) and Fine-Tuning (30 Epochs) on NVIDIA T4 GPU.'
          },
          {
            src: 'assets/img/projects/santika-cm.jpg',
            webp: 'assets/img/projects/santika-cm.webp',
            alt: 'ResNet-50 Evaluation Confusion Matrix on 405 Test Images',
            caption: 'ResNet-50 Test Confusion Matrix (82.72% Accuracy, 0.8822 Early Blight F1-Score) Presented at SANTIKA 2024.'
          }
        ],
        link: null,
        linkLabel: null,
        problem: [
          'Significant class imbalance between healthy and diseased potato leaf samples in the public PLD dataset.',
          'Needed to benchmark residual network (ResNet50) pathology feature extraction before progressing to lighter mobile-ready architectures.'
        ],
        solution: [
          'Applied minority-class oversampling on Healthy leaf images to balance class representation during training.',
          'Designed a custom classification head combining Dual Pooling (Global Average Pooling + Global Max Pooling) to capture both global background cues and localized lesion textures.',
          'Trained via two-phase transfer learning regularized with Dropout and Label Smoothing.'
        ],
        process: [
          { title: 'Healthy Class Oversampling', desc: 'Augmented and generated 487 additional Healthy leaf samples to balance every class cleanly at 1,303 training images.' },
          { title: 'Dual Pooling Head Engineering', desc: 'Concatenated GAP and GMP outputs into dense layers (512 and 256 units) preceding the Softmax classifier.' },
          { title: 'Google Colab GPU Training', desc: 'Trained for 40 Feature Extraction epochs and 30 Fine-Tuning epochs utilizing NVIDIA T4 GPU acceleration.' },
          { title: 'National Conference Presentation', desc: 'Presented research findings directly as an oral Paper Presenter at the SANTIKA Volume 4 National Informatics Conference.' }
        ],
        tools: ['Python', 'TensorFlow', 'Keras', 'ResNet50', 'Dual Pooling (GAP+GMP)', 'Google Colab GPU T4'],
        results: 'Achieved 82.72% test accuracy across 405 evaluation images with strong Early Blight recognition (F1-Score 0.8822). Presented directly as Paper Presenter at SANTIKA 2024.'
      },
      'undangan-online': {
        title: 'Online Wedding Invitation — Jihan & Ilham',
        category: 'Web Development · Digital Invitation',
        period: 'November 2026',
        image: 'assets/img/projects/undangan-ss-cover.jpg',
        gallery: [
          {
            src: 'assets/img/projects/undangan-ss-cover.jpg',
            alt: 'Jihan & Ilham Digital Wedding Invitation Cover Page',
            caption: 'Invitation cover featuring Javanese couple illustration, gold typography, and "Open Invitation" button. Guest names auto-personalize from URL query (?to=GuestName).'
          },
          {
            src: 'assets/img/projects/undangan-ss-couple.jpg',
            alt: 'Couple Spotlight, Qur\'anic Verse Quote & Event Countdown Section',
            caption: '"Counting Down to Our Special Day" section displaying framed couple illustration, QS. Ar-Rum: 21 quote, and live wedding countdown timer.'
          },
          {
            src: 'assets/img/projects/undangan-ss-location.jpg',
            alt: 'Ceremony & Reception Schedule with Google Maps & Waze Navigation',
            caption: 'Schedule details for Akad Nikah (06:30–08:00 WIB) and Reception (11:00–13:00 WIB) at Sasana Praja Hall Ponorogo, with direct Google Maps & Waze launch buttons.'
          },
          {
            src: 'assets/img/projects/undangan-ss-rsvp.jpg',
            alt: 'Real-Time Guest Attendance RSVP Form powered by Firebase Firestore',
            caption: 'Real-time Firebase Firestore RSVP form allowing guests to submit names, party sizes, attendance statuses, and opt into H-1 WhatsApp reminders.'
          }
        ],
        link: 'https://jihanilham.online/?to=Tamu',
        linkLabel: 'Visit Invitation Website',
        problem: [
          'Built specifically as a wedding gift for my elder sister, Jihan Ulya Ulinnuha, whose wedding took place on November 21, 2026.',
          'Physical printed invitations have strict distribution limits and cannot efficiently reach out-of-town or international guests.',
          'Traditional RSVP tracking via manual WhatsApp replies creates unstructured messages that are tedious to consolidate.',
          'Static cards cannot provide instant interactive access to event schedules, live navigation maps, and digital wishes on guests\' smartphones.',
          'Printed pages cannot embed highlight videos, background music, direct map routing, or real-time guestbooks.'
        ],
        solution: [
          'Built a fully mobile-first digital wedding invitation website for my elder sister, shareable over WhatsApp with automatic guest personalization via URL parameters (?to=GuestName).',
          'Integrated a real-time RSVP system powered by Firebase Firestore so guests can confirm attendance directly into cloud storage.',
          'Created a companion guest link generator tool (generator-tamu.html) enabling batch generation of 100+ personalized URLs exported directly to Excel for streamlined WhatsApp distribution.',
          'Embedded an autoplay wedding highlight video, CSS falling petal and flying butterfly animations, a live countdown timer, and background music playback with mute controls.'
        ],
        process: [
          { title: 'Concept & Theme Design', desc: 'Crafted an elegant wedding aesthetic pairing gold (#dfbe6f) and cream palettes, serif + modern typography, and lightweight pure-CSS floral animations without heavy UI frameworks.' },
          { title: 'Cover & Main Experience', desc: 'Built a fullscreen cover gate with couple artwork, subtle camera vignette framing, animated SVG butterflies, and a ripple-animated invitation open trigger.' },
          { title: 'Firebase Firestore RSVP Integration', desc: 'Connected the guest confirmation form directly to Firebase Firestore to persist guest names, attendance statuses (Attending / Unable / Undecided), and guest counts in real time.' },
          { title: 'Personalized Link Generator (Excel Export)', desc: 'Built generator-tamu.html to process guest lists, generate personalized (?to=GuestName) links for each recipient, and export ready-to-send Excel (.xlsx) sheets via SheetJS.' },
          { title: 'Mobile & Performance Optimization', desc: 'Optimized images, configured playsinline & muted attributes for seamless iOS Safari video autoplay, and included scroll-reveal animations, dark/light toggles, and reading progress indicators.' }
        ],
        tools: ['HTML5', 'CSS3 (Petal & Butterfly Animations)', 'Vanilla JavaScript', 'Firebase Firestore', 'Google Maps Embed', 'SheetJS (Excel Export)', 'Mobile-First Design'],
        results: 'Successfully used for my elder sister\'s wedding (Jihan Ulya Ulinnuha & Ilham Aulia Majid) on November 21, 2026. Hundreds of guests opened personalized WhatsApp links and submitted real-time RSVPs stored in Firestore. Still live at jihanilham.online.'
      }
    }
  };

  const uiStrings = {
    id: {
      typingRoles: ['Machine Learning Engineer', 'UI/UX Designer', 'Web Developer'],
      cmdEmpty: 'Tidak ada hasil untuk pencarian tersebut.',
      thumbAriaPrefix: 'Lihat gambar',
      searchableItems: [
        { title: 'Tentang Saya (About)', sub: 'Profil & Rekapitulasi Akademik IPK 3.82', category: 'Navigasi', type: 'section', target: '#about' },
        { title: 'Projek Skripsi: Klasifikasi Penyakit Kentang', sub: 'MobileNetV3-Small (98.15% Akurasi)', category: 'Projek', type: 'modal', target: 'skripsi' },
        { title: 'Projek Magang: Redesain SILOBA Dinkes Jatim', sub: 'Figma UI/UX & Evaluasi Desain Bersama Dinkes Jatim', category: 'Projek', type: 'modal', target: 'magang' },
        { title: 'Publikasi Jurnal Sinta 4 (Bit-Tech)', sub: 'Komparasi Split Ratio Dataset — Akurasi 96.80%', category: 'Publikasi', type: 'modal', target: 'jurnal-sinta4' },
        { title: 'Artikel SANTIKA 2024: ResNet50', sub: 'Seminar Nasional SANTIKA UPN Veteran Jatim', category: 'Publikasi', type: 'modal', target: 'artikel-santika' },
        { title: 'Projek Web: Undangan Pernikahan Online', sub: 'Jihan & Ilham (jihanilham.online) · Firebase Firestore', category: 'Projek', type: 'modal', target: 'undangan-online' },
        { title: 'Skills: Machine Learning & Deep Learning', sub: 'TensorFlow, Keras, CNN, Scikit-Learn', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Skills: UI/UX & Product Design', sub: 'Figma, Prototyping, Wireframing, Usability Testing', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Skills: Web Development & Cloud', sub: 'HTML5, CSS3, JavaScript, Node.js, Hapi, GCP', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Soft Skills & Other Tools', sub: 'Komunikatif, Berpikir Kritis, Analitis, Canva, DaVinci Resolve, MS Office', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Riwayat Pendidikan & Pengalaman', sub: 'UPN Veteran Jatim, Bangkit Academy, Dinkes Jatim', category: 'Timeline', type: 'section', target: '#experience' },
        { title: 'Sertifikat & Lisensi', sub: 'BNSP Junior Web, Bangkit Cloud, BISA AI Excel, Dicoding', category: 'Sertifikat', type: 'section', target: '#certificates' },
        { title: 'Sertifikat Basic Excel — BISA AI Academy', sub: 'Pelatihan Asinkronus Microsoft Excel (No: 2026/294/76203)', category: 'Sertifikat', type: 'section', target: '#certificates' },
        { title: 'Minat & Hobi', sub: 'Teknologi & AI, Psikologi, Badminton, Workout', category: 'Minat', type: 'section', target: '#interests' },
        { title: 'Hubungi Saya (Kontak)', sub: 'Email & LinkedIn Muhammad Ahsanur Rafi', category: 'Kontak', type: 'section', target: '#contact' },
        { title: 'Download Curriculum Vitae (CV)', sub: 'CV_Muhammad_Ahsanur_Rafi.pdf', category: 'Aksi', type: 'download', target: '' },
        { title: 'Switch to English (/english)', sub: 'Ubah bahasa website ke versi full English', category: 'Bahasa', type: 'lang', target: 'en' }
      ]
    },
    en: {
      typingRoles: ['Machine Learning Engineer', 'UI/UX Designer', 'Web Developer'],
      cmdEmpty: 'No results match your search.',
      thumbAriaPrefix: 'View image',
      searchableItems: [
        { title: 'About Me', sub: 'Profile & Academic Highlights (GPA 3.82)', category: 'Navigation', type: 'section', target: '#about' },
        { title: 'Thesis Project: Potato Leaf Disease Classification', sub: 'MobileNetV3-Small (98.15% Test Accuracy)', category: 'Project', type: 'modal', target: 'skripsi' },
        { title: 'Internship Project: SILOBA UI/UX Redesign', sub: 'Figma High-Fidelity Prototype for East Java Health Office', category: 'Project', type: 'modal', target: 'magang' },
        { title: 'Sinta 4 Journal Publication (Bit-Tech)', sub: 'Dataset Split Ratio Comparison — 96.80% Peak Accuracy', category: 'Research', type: 'modal', target: 'jurnal-sinta4' },
        { title: 'SANTIKA 2024 Conference Paper: ResNet50', sub: 'National Informatics Conference Paper Presenter', category: 'Research', type: 'modal', target: 'artikel-santika' },
        { title: 'Web Project: Online Wedding Invitation', sub: 'Jihan & Ilham (jihanilham.online) · Firebase Firestore', category: 'Project', type: 'modal', target: 'undangan-online' },
        { title: 'Skills: Machine Learning & Deep Learning', sub: 'TensorFlow, Keras, CNN, Scikit-Learn, OpenCV', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Skills: UI/UX & Product Design', sub: 'Figma, Prototyping, Wireframing, User-Centered Design', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Skills: Web Development & Cloud', sub: 'HTML5, CSS3, JavaScript, Node.js, Hapi, GCP', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Soft Skills & Other Tools', sub: 'Logical Thinking, Critical Analysis, Canva, DaVinci Resolve, Office', category: 'Skills', type: 'section', target: '#skills' },
        { title: 'Education & Experience Timeline', sub: 'UPN Veteran East Java, Bangkit Academy, Health Office', category: 'Timeline', type: 'section', target: '#experience' },
        { title: 'Official Certificates & Credentials', sub: 'BNSP Junior Web, Bangkit Cloud, BISA AI Excel, Dicoding', category: 'Certificates', type: 'section', target: '#certificates' },
        { title: 'Basic Excel Certificate — BISA AI Academy', sub: 'Microsoft Excel Training (No: 2026/294/76203)', category: 'Certificates', type: 'section', target: '#certificates' },
        { title: 'Interests & Hobbies', sub: 'Technology & AI, Psychology, Badminton, Workout', category: 'Interests', type: 'section', target: '#interests' },
        { title: 'Contact Me', sub: 'Email & LinkedIn — Muhammad Ahsanur Rafi', category: 'Contact', type: 'section', target: '#contact' },
        { title: 'Download Resume / CV (PDF)', sub: 'Muhammad_Ahsanur_Rafi-resume.pdf', category: 'Action', type: 'download', target: '' },
        { title: 'Ganti ke Bahasa Indonesia (/)', sub: 'Switch website back to Indonesian version', category: 'Language', type: 'lang', target: 'id' }
      ]
    }
  };

  let currentLang = 'id';

  function detectInitialLang(useDocFallback = true) {
    if (typeof window !== 'undefined' && window.location) {
      const path = window.location.pathname || '';
      if (/(?:^|\/)(english|en)(?:\.html)?\/?$/i.test(path)) return 'en';
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'english') return 'en';
      if (qLang === 'id') return 'id';
    }
    if (useDocFallback && typeof document !== 'undefined' && document.documentElement) {
      const docLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
      if (docLang.startsWith('en')) return 'en';
    }
    return 'id';
  }

  function updateBrowserUrl(lang, mode = 'push') {
    if (typeof window === 'undefined' || !window.location || !window.history) return;
    const proto = window.location.protocol;
    const hash = window.location.hash || '';

    if (proto === 'http:' || proto === 'https:') {
      const targetPath = lang === 'en' ? '/english' : '/';
      const currentPath = window.location.pathname;
      const needsUpdate = currentPath !== targetPath || Boolean(window.location.search);
      if (needsUpdate) {
        const nextUrl = `${targetPath}${hash}`;
        if (mode === 'replace') {
          window.history.replaceState({ lang }, '', nextUrl);
        } else if (mode === 'push') {
          window.history.pushState({ lang }, '', nextUrl);
        }
      }
    } else if (proto === 'file:' && mode === 'push') {
      const fileTarget = lang === 'en' ? 'english.html' : 'index.html';
      const currentFile = (window.location.pathname || '').split('/').pop() || 'index.html';
      if (currentFile.toLowerCase() !== fileTarget) {
        window.location.href = `${fileTarget}${hash}`;
      }
    }
  }

  function applyDomTranslations(lang) {
    const dict = translations[lang] || translations.id;
    currentLang = lang === 'en' ? 'en' : 'id';

    if (typeof document === 'undefined') return;
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('data-lang', currentLang);

    if (dict['meta.title']) {
      document.title = dict['meta.title'];
    }
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict['meta.description']) {
      metaDesc.setAttribute('content', dict['meta.description']);
    }

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('aria-label', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('title', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('placeholder', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('alt', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-caption]').forEach((el) => {
      const key = el.getAttribute('data-i18n-caption');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('data-caption', dict[key]);
      }
    });

    document.querySelectorAll('[data-i18n-href]').forEach((el) => {
      const key = el.getAttribute('data-i18n-href');
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute('href', dict[key]);
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const btnLang = btn.getAttribute('data-lang-btn');
      const isActive = btnLang === currentLang;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function setLanguage(lang, options = {}) {
    const normalized = lang === 'en' ? 'en' : 'id';
    const { updateUrl = true, historyMode = 'push' } = options;

    applyDomTranslations(normalized);

    if (updateUrl) {
      updateBrowserUrl(normalized, historyMode);
    }

    if (typeof window !== 'undefined' && typeof CustomEvent === 'function') {
      window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: normalized } }));
    }
  }

  function initLanguageRouter() {
    const initial = detectInitialLang(true);
    applyDomTranslations(initial);

    // Ensure initial history state and ?lang=en URL normalization work cleanly for Back/Forward
    if (typeof window !== 'undefined' && window.location && (window.location.protocol === 'http:' || window.location.protocol === 'https:')) {
      if (window.location.search.includes('lang=')) {
        updateBrowserUrl(initial, 'replace');
      } else if (window.history && (!window.history.state || window.history.state.lang !== initial)) {
        window.history.replaceState({ ...(window.history.state || {}), lang: initial }, '', window.location.href);
      }
    }

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetLang = btn.getAttribute('data-lang-btn');
        if (targetLang && targetLang !== currentLang) {
          setLanguage(targetLang, { updateUrl: true, historyMode: 'push' });
        }
      });
    });

    window.addEventListener('popstate', (e) => {
      const stateLang = e && e.state && (e.state.lang === 'en' || e.state.lang === 'id') ? e.state.lang : null;
      const detected = stateLang || detectInitialLang(false);
      if (detected !== currentLang) {
        setLanguage(detected, { updateUrl: false });
      }
    });
  }

  const api = {
    translations,
    projectsDataByLang,
    uiStrings,
    detectInitialLang,
    getLang: () => currentLang,
    getUi: (lang = currentLang) => uiStrings[lang] || uiStrings.id,
    getProjectsData: (lang = currentLang) => projectsDataByLang[lang] || projectsDataByLang.id,
    setLanguage,
    applyDomTranslations,
    initLanguageRouter
  };

  if (typeof window !== 'undefined') {
    window.PORTFOLIO_I18N = api;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})();
