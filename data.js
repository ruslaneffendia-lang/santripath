/**
 * SantriPath (PetaSantri) - Data Dummy Realistis & Terkurasi
 * Catatan: Jadwal dan tautan beasiswa adalah rujukan umum/perkiraan tahunan.
 */

const ROADMAP_DATA = {
  "dalam-negeri": {
    id: "dalam-negeri",
    label: "Dalam Negeri",
    shortLabel: "Dalam Negeri",
    icon: "landmark",
    badge: "PTN • PTKIN • PTS Favorit",
    title: "Peta Jalur Kuliah Dalam Negeri",
    summary:
      "Cocok untuk santri MA/SMK yang mengincar SNBP/SNBT, SPAN-PTKIN, PBSB Kemenag, maupun jalur Beasiswa Tahfidz di kampus negeri & swasta unggulan.",
    programs: ["SNBP & SNBT", "SPAN/UM-PTKIN", "PBSB Kemenag", "Beasiswa Tahfidz"],
    phases: [
      {
        id: "dn-phase-1",
        step: "01",
        timeline: "H-12 s.d. H-6 Bulan",
        title: "Persiapan Awal, Minat Jurusan & Hafalan",
        subtitle: "Mantapkan niat bareng orang tua & wali kelas sebelum kesibukan ujian akhir pondok.",
        items: [
          {
            id: "dn-1-1",
            title: "Petakan 2–3 jurusan impian & cek syarat linearitas MA/SMK",
            tip: "Cek apakah jurusan tujuan menerima lintas jurusan atau wajib dari IPA/IPS/TKJ/RPL."
          },
          {
            id: "dn-1-2",
            title: "Pastikan NISN, NIK, dan data rapor semester 1–5 sudah sinkron di Dapodik/EMIS",
            tip: "Tanyakan langsung ke operator tata usaha MA/SMK supaya tidak mentok saat finalisasi PDSS."
          },
          {
            id: "dn-1-3",
            title: "Rapikan sertifikat prestasi, kepengurusan pondok, & syahadah tahfidz",
            tip: "Scan berwarna dari dokumen asli (PDF max 1–2 MB) dan simpan rapi di Google Drive."
          },
          {
            id: "dn-1-4",
            title: "Mulai rutinkan latihan soal TPS/Literasi & numerasi minimal 30 menit sehari",
            tip: "Bisa curi waktu habis Subuh atau jam muthola'ah bersama teman sekamar."
          }
        ]
      },
      {
        id: "dn-phase-2",
        step: "02",
        timeline: "H-5 s.d. H-3 Bulan",
        title: "Pengumpulan Berkas & Rekomendasi Pondok",
        subtitle: "Siapkan dokumen administratif dan restu pimpinan pondok sejak jauh hari.",
        items: [
          {
            id: "dn-2-1",
            title: "Ajukan Surat Keterangan Santri Aktif & Rekomendasi Pimpinan Pondok/Kiai",
            tip: "Gunakan draf di menu Template agar pengurus pondok lebih cepat memproses tanda tangan & stempel."
          },
          {
            id: "dn-2-2",
            title: "Siapkan dokumen pendukung ekonomi/KIP Kuliah (jika mendaftar jalur afirmasi)",
            tip: "Seperti KK, slip/surat keterangan penghasilan orang tua, serta foto rumah jika diminta sistem."
          },
          {
            id: "dn-2-3",
            title: "Legalisir fotokopi rapor & surat keterangan hafalan (bila ada target jalur tahfidz)",
            tip: "Banyak kampus seperti UIN, UI, UGM, & IPB meminta bukti resmi dari lembaga tahfidz/pondok."
          }
        ]
      },
      {
        id: "dn-phase-3",
        step: "03",
        timeline: "H-2 s.d. H-1 Bulan",
        title: "Latihan Tes, Simulasi & Persiapan Wawancara",
        subtitle: "Fokus pada strategi pengerjaan soal dan latihan menyampaikan motivasi diri.",
        items: [
          {
            id: "dn-3-1",
            title: "Ikuti minimal 3–5 kali tryout SNBT/UM-PTKIN dan evaluasi materi terlemah",
            tip: "Jangan cuma mengejar skor tinggi; catat tipe soal yang paling sering menguras waktu."
          },
          {
            id: "dn-3-2",
            title: "Latih setoran & muraja'ah khusus jalur Tahfidz / ujian baca kitab (PBSB)",
            tip: "Minta kakak alumni atau ustadz menyimak langsung dengan suasana simulasi tes."
          },
          {
            id: "dn-3-3",
            title: "Susun narasi wawancara: latar belakang santri, rencana kuliah, & manfaat bagi umat",
            tip: "Ceritakan pengalaman khidmah atau organisasi OPPM/OSIS secara jujur dan runtut."
          }
        ]
      },
      {
        id: "dn-phase-4",
        step: "04",
        timeline: "Bulan Pendaftaran & Pengumuman",
        title: "Pendaftaran Final, Ujian & Daftar Ulang",
        subtitle: "Cek ulang semua detail sebelum klik simpan permanen.",
        items: [
          {
            id: "dn-4-1",
            title: "Daftar akun SNPMB / SPAN-PTKIN / PBSB dan finalisasi sebelum H-2 penutupan",
            tip: "Hindari upload di hari terakhir karena server portal nasional sering padat."
          },
          {
            id: "dn-4-2",
            title: "Cetak kartu peserta ujian dan survei lokasi UTBK/seleksi sehari sebelumnya",
            tip: "Bawa map khusus berisi KTP/kartu pelajar, kartu peserta, dan perlengkapan yang disyaratkan."
          },
          {
            id: "dn-4-3",
            title: "Pantau pengumuman kelulusan, jadwal daftar ulang, dan unggah UKT/beasiswa",
            tip: "Jangan lupa sowan pamitan ke Kiai/ustadz setelah resmi diterima sebagai wujud adab santri."
          }
        ]
      }
    ]
  },

  "timur-tengah": {
    id: "timur-tengah",
    label: "Timur Tengah",
    shortLabel: "Timur Tengah",
    icon: "compass",
    badge: "Mesir • Madinah • Maroko",
    title: "Peta Jalur Kampus Timur Tengah",
    summary:
      "Panduan bertahap untuk santri yang bercita-cita menimba ilmu agama & bahasa di Universitas Al-Azhar Mesir, Universitas Islam Madinah, Maroko, Sudan, atau Tunisia.",
    programs: ["Al-Azhar Mesir", "UI Madinah", "Universitas Maroko", "Tunisia / Yordania"],
    phases: [
      {
        id: "tt-phase-1",
        step: "01",
        timeline: "H-12 s.d. H-6 Bulan",
        title: "Penguatan Bahasa Arab, Kitab & Tahfidz",
        subtitle: "Fondasi utama seleksi Timur Tengah ada pada kelancaran bahasa Arab dan hafalan Qur'an.",
        items: [
          {
            id: "tt-1-1",
            title: "Mantapkan nahwu-shorof dasar, muhadatsah (berbicara), dan pemahaman teks gundul",
            tip: "Targetkan bisa memperkenalkan diri, menceritakan keseharian di pondok, dan paham inti paragraf Arab."
          },
          {
            id: "tt-1-2",
            title: "Perkuat hafalan Al-Qur'an (target aman min. 2–5 juz untuk Mesir, 15–30 juz untuk beasiswa)",
            tip: "Jaga kualitas mutqin karena penguji lisan biasanya melompat-lompat ayat."
          },
          {
            id: "tt-1-3",
            title: "Cek apakah pondok memiliki muadalah (penyetaraan ijazah) dengan Al-Azhar/Madinah",
            tip: "Kalau belum muadalah, tetap bisa lewat jalur seleksi Kemenag / Pusat Bahasa / Daurah."
          },
          {
            id: "tt-1-4",
            title: "Mulai urus pembuatan Paspor (minimal masa berlaku > 18 bulan saat berangkat)",
            tip: "Pastikan penulisan nama di paspor sama persis dengan ijazah dan akta kelahiran."
          }
        ]
      },
      {
        id: "tt-phase-2",
        step: "02",
        timeline: "H-5 s.d. H-3 Bulan",
        title: "Pengumpulan Berkas, Terjemahan & Tazkiyah",
        subtitle: "Dokumen luar negeri membutuhkan ketelitian nama, legalisasi, dan surat rekomendasi (tazkiyah).",
        items: [
          {
            id: "tt-2-1",
            title: "Siapkan Surat Tazkiyah / Rekomendasi dari Pimpinan Pondok atau Lembaga Islam resmi",
            tip: "Untuk UI Madinah & Al-Azhar, versi bahasa Arab yang rapi dan berkop resmi sangat dianjurkan."
          },
          {
            id: "tt-2-2",
            title: "Siapkan akta lahir, KK, rapor, dan ijazah/SKL untuk diterjemahkan penerjemah tersumpah",
            tip: "Beberapa portal seperti Study in Saudi menerima dokumen terjemahan Inggris maupun Arab."
          },
          {
            id: "tt-2-3",
            title: "Lakukan tes kesehatan (medical check-up) bila sudah diminta pada tahap seleksi awal",
            tip: "Simpan juga hasil pemeriksaan bebas penyakit menular di folder digital cadangan."
          }
        ]
      },
      {
        id: "tt-phase-3",
        step: "03",
        timeline: "H-2 s.d. H-1 Bulan",
        title: "Latihan Ujian Ikhtibar & Wawancara Lisan",
        subtitle: "Biasakan diri menjawab tes berbasis CBT dan percakapan langsung dengan penguji.",
        items: [
          {
            id: "tt-3-1",
            title: "Latihan soal tahdid mustawa (tes penempatan level bahasa Arab) dan tsaqafah islamiyah",
            tip: "Ikuti kelas persiapan atau bimbingan gratis dari organisasi mahasiswa daerah (PPMI/IKPM/alumni)."
          },
          {
            id: "tt-3-2",
            title: "Simulasi wawancara bahasa Arab: motivasi kuliah, fiqih dasar, dan wawasan kebangsaan",
            tip: "Jawab dengan tenang, sopan, dan tidak perlu panik jika diminta membaca teks pendek."
          },
          {
            id: "tt-3-3",
            title: "Pelajari skema biaya hidup, asrama, & jalur beasiswa (Kemenag, Baznas, PBNU, atau mandiri)",
            tip: "Diskusikan rencana anggaran awal bersama orang tua sambil tetap berikhtiar jalur beasiswa."
          }
        ]
      },
      {
        id: "tt-phase-4",
        step: "04",
        timeline: "Pendaftaran, Visa & Keberangkatan",
        title: "Submit Portal, Legalisasi & Persiapan Safar",
        subtitle: "Tahap krusial sebelum benar-benar menginjakkan kaki di negara tujuan.",
        items: [
          {
            id: "tt-4-1",
            title: "Daftar resmi melalui portal Kemenag/Pusat Bahasa atau Study in Saudi sesuai jadwal",
            tip: "Waspada calo tidak jelas; selalu verifikasi pengumuman lewat kanal resmi atau mentor alumni."
          },
          {
            id: "tt-4-2",
            title: "Selesaikan legalisasi Kemenkumham, Kemenlu, dan Kedutaan negara tujuan (Apostille)",
            tip: "Catat nomor resi dokumen asli agar aman selama proses pengiriman antar instansi."
          },
          {
            id: "tt-4-3",
            title: "Hubungi persatuan pelajar Indonesia (PPMI/Keluarga Daerah) untuk penjemputan & tempat tinggal",
            tip: "Cari tahu barang apa saja yang wajib dibawa dari Indonesia (terutama kamus, obat, & pakaian musim dingin)."
          }
        ]
      }
    ]
  },

  "luar-negeri": {
    id: "luar-negeri",
    label: "Luar Negeri Umum",
    shortLabel: "Luar Negeri Umum",
    icon: "globe",
    badge: "Turki • Jepang • Korea • Global",
    title: "Peta Jalur Beasiswa Luar Negeri Umum",
    summary:
      "Dirancang untuk santri MA/SMK yang ingin kuliah sains, teknik, sosial, maupun humaniora di Turki, Jepang, Korea Selatan, Eropa, atau negara lain melalui beasiswa penuh.",
    programs: ["Türkiye Bursları", "MEXT Jepang", "GKS Korea", "Persiapan LPDP / BIB"],
    phases: [
      {
        id: "ln-phase-1",
        step: "01",
        timeline: "H-12 s.d. H-6 Bulan",
        title: "Bahasa Asing, Riset Kampus & Rekam Jejak",
        subtitle: "Beasiswa luar negeri sangat menghargai konsistensi belajar, karakter, dan visi kontribusi.",
        items: [
          {
            id: "ln-1-1",
            title: "Mulai persiapkan sertifikat bahasa Inggris (IELTS/TOEFL iBT/Duolingo) atau bahasa negara tujuan",
            tip: "Untuk Türkiye Bursları & MEXT, nilai awal boleh menyusul, tetapi punya skor bahasa sangat memperkuat peluang."
          },
          {
            id: "ln-1-2",
            title: "Riset 3–5 kampus dan jurusan yang selaras dengan nilai rapor MA/SMK serta minatmu",
            tip: "Pahami kurikulum jurusan tersebut supaya tulisan esai terasa spesifik, bukan sekadar 'ingin ke luar negeri'."
          },
          {
            id: "ln-1-3",
            title: "Dokumentasikan dampak kegiatan organisasi, khidmah masyarakat, lomba, atau proyek SMK",
            tip: "Nilai kepemimpinan di asrama atau panitia acara pondok sangat relevan untuk penilaian holistik."
          },
          {
            id: "ln-1-4",
            title: "Pastikan Paspor atau e-KTP aktif dan cek aturan batas usia & minimal rata-rata rapor",
            tip: "Misalnya Türkiye Bursları S1 umumnya mensyaratkan rata-rata nilai akademik min. 70%."
          }
        ]
      },
      {
        id: "ln-phase-2",
        step: "02",
        timeline: "H-5 s.d. H-3 Bulan",
        title: "Menyusun Motivation Letter, CV & Rekomendasi",
        subtitle: "Inilah pembeda utama santri saat bersaing dengan pendaftar dari seluruh dunia.",
        items: [
          {
            id: "ln-2-1",
            title: "Tulis draf Motivation Letter / Letter of Intent dengan alur cerita santri yang autentik",
            tip: "Tunjukkan bagaimana nilai disiplin pesantren membentuk cara berpikirmu dan rencana kontribusi sepulang kuliah."
          },
          {
            id: "ln-2-2",
            title: "Susun CV 1–2 halaman berformat internasional (rapi, berbasis capaian, bebas salah ketik)",
            tip: "Gunakan template CV Pesantren di bawah agar istilah seperti 'OPPM' atau 'Musyrif' mudah dipahami juri global."
          },
          {
            id: "ln-2-3",
            title: "Minta 2 Surat Rekomendasi (misal: Pimpinan Pondok/Kiai & Guru Mata Pelajaran/Wali Kelas)",
            tip: "Berikan mereka informasi ringkas tentang prestasi dan jurusan yang kamu tuju agar isinya kuat."
          }
        ]
      },
      {
        id: "ln-phase-3",
        step: "03",
        timeline: "H-2 s.d. H-1 Bulan",
        title: "Review Kakak Alumni & Simulasi Wawancara",
        subtitle: "Jangan jalan sendiri—minta sudut pandang alumni yang sudah lolos sebelumnya.",
        items: [
          {
            id: "ln-3-1",
            title: "Minta proofreading esai & CV ke kakak alumni SantriPath atau guru bahasa Inggris pondok",
            tip: "Minimal lakukan 2–3 putaran revisi sampai setiap paragraf fokus dan tidak bertele-tele."
          },
          {
            id: "ln-3-2",
            title: "Latihan wawancara berbahasa Inggris secara rutin (rekam suara/video untuk evaluasi)",
            tip: "Siapkan jawaban untuk pertanyaan klasik: 'Mengapa negara ini?', 'Mengapa jurusan ini?', dan 'Apa rencanamu 5 tahun lagi?'."
          },
          {
            id: "ln-3-3",
            title: "Siapkan rencana cadangan (Plan B) seperti kampus dalam negeri atau beasiswa BIB/PBSB",
            tip: "Pejuang beasiswa yang tenang selalu punya lebih dari satu jalur ikhtiar yang dipersiapkan matang."
          }
        ]
      },
      {
        id: "ln-phase-4",
        step: "04",
        timeline: "Januari–Mei (Umumnya)",
        title: "Submit Aplikasi, Wawancara & Persiapan Budaya",
        subtitle: "Pastikan tidak ada dokumen terpotong atau format file yang salah.",
        items: [
          {
            id: "ln-4-1",
            title: "Unggah seluruh berkas PDF terbaca jelas dan submit minimal 3 hari sebelum deadline",
            tip: "Perhatikan zona waktu deadline (UTC/waktu lokal negara penyelenggara)."
          },
          {
            id: "ln-4-2",
            title: "Cek email (termasuk folder spam) setiap minggu untuk undangan tes tertulis atau wawancara",
            tip: "Gunakan alamat email yang rapi dan profesional, bukan nama panggilan bercanda."
          },
          {
            id: "ln-4-3",
            title: "Bila dinyatakan lolos, ikuti briefing PPI negara tujuan, pengurusan visa pelajar & akomodasi",
            tip: "Pelajari juga tips makanan halal, komunitas muslim setempat, dan manajemen keuangan bulanan."
          }
        ]
      }
    ]
  }
};

const SCHOLARSHIPS_DATA = [
  {
    id: "pbsb-kemenag",
    name: "PBSB Kemenag",
    fullName: "Program Beasiswa Santri Berprestasi",
    organizer: "Kementerian Agama RI",
    categories: ["Dalam Negeri", "Jalur Tahfidz"],
    primaryTag: "Dalam Negeri",
    level: "S1 / D4",
    benefit: "Biaya kuliah (UKT) penuh, uang saku bulanan, asrama/pembinaan & biaya transportasi awal.",
    benefitList: [
      "Pembebasan penuh biaya kuliah (UKT/SPP) di PTN/PTKIN mitra",
      "Bantuan biaya hidup & tunjangan buku/riset sesuai ketentuan",
      "Pembinaan karakter & asrama terintegrasi bagi mahasiswa penerima",
      "Berbagai pilihan prodi strategis (Kedokteran, Sains, Teknik, Ekonomi Syariah, Ilmu Al-Qur'an)"
    ],
    deadline: "Perkiraan: April – Mei (Tahunan)",
    santriRequirement: "Wajib lulusan pondok pesantren resmi (terdaftar di EMIS) & surat rekomendasi pimpinan pondok.",
    generalRequirements: [
      "Santri aktif kelas 12 atau lulusan maksimal 3 tahun terakhir dari MA/PDF/Muadalah di bawah naungan pesantren",
      "Berakhlak mulia, sehat jasmani & rohani, serta belum menikah",
      "Memiliki nilai rapor baik serta memenuhi syarat program studi tujuan (termasuk jalur tahfidz bila disyaratkan kampus)",
      "Bersedia menandatangani surat komitmen pengabdian kembali ke pesantren/masyarakat"
    ],
    selectionSteps: [
      "Pendaftaran online & unggah berkas rekomendasi pondok di portal Kemenag",
      "Seleksi administrasi & verifikasi keaktifan pesantren (EMIS)",
      "Ujian seleksi berbasis komputer (CBT): TPS, Bahasa Arab/Inggris, & Wawasan Pesantren",
      "Tes wawancara (termasuk uji baca kitab/hafalan bagi prodi tertentu)"
    ],
    alumniTip: "Sering-sering koordinasi dengan operator pondok supaya data santri di EMIS sudah aktif sebelum pendaftaran dibuka. Latih juga baca kitab dasar dan wawasan keindonesiaan sejak kelas 12 awal.",
    officialUrl: "https://beasiswa.kemenag.go.id",
    officialLabel: "Portal Beasiswa Kemenag"
  },
  {
    id: "al-azhar-mesir",
    name: "Beasiswa Al-Azhar Mesir",
    fullName: "Beasiswa S1 Universitas Al-Azhar Kairo",
    organizer: "Al-Azhar / Kemenag RI / Mitra Lembaga",
    categories: ["Timur Tengah", "Jalur Tahfidz"],
    primaryTag: "Timur Tengah",
    level: "S1 (Lc.)",
    benefit: "Bebas biaya kuliah di Al-Azhar, peluang tunjangan asrama/living cost (tergantung skema beasiswa).",
    benefitList: [
      "Kuliah bebas SPP di salah satu kampus Islam tertua di dunia (Fakultas Syariah, Ushuluddin, Lughah, dll.)",
      "Kesempatan mendapat beasiswa living cost/asrama lewat jalur Al-Azhar langsung, PBNU, atau Baznas",
      "Jaringan keilmuan sanad ulama, majelis talaqqi masjid Al-Azhar, dan komunitas santri Indonesia terbesar di luar negeri"
    ],
    deadline: "Perkiraan: Mei – Juli (Tahunan)",
    santriRequirement: "Menguasai bahasa Arab dasar, memiliki hafalan Al-Qur'an, dan diutamakan punya surat tazkiyah pondok.",
    generalRequirements: [
      "Lulusan MA/sederajat atau pondok pesantren muadalah (usia umumnya maksimal 24 tahun)",
      "Mampu membaca teks bahasa Arab, menulis, serta memahami kaidah nahwu-shorof dasar",
      "Memiliki hafalan Al-Qur'an (umumnya minimal 2–3 juz untuk jalur seleksi umum, lebih tinggi untuk kuota beasiswa penuh)",
      "Sehat jasmani dan melengkapi dokumen paspor serta legalisasi ijazah"
    ],
    selectionSteps: [
      "Pendaftaran melalui portal Pusiba/Kemenag atau lembaga penyalur beasiswa resmi",
      "Seleksi berkas & pembayaran biaya tes seleksi (bila melalui jalur ujian resmi)",
      "Tes tertulis/CBT (bahasa Arab, tsaqafah islamiyah) dan tes lisan/wawancara",
      "Program pembekalan/Daurah Bahasa Arab sebelum keberangkatan ke Kairo"
    ],
    alumniTip: "Jangan tunggu lulus untuk belajar muhadatsah dan mutqin-kan juz yang sudah dihafal. Bila pondokmu belum berstatus muadalah, jalur seleksi Kemenag/Pusiba tetap terbuka lebar setiap tahun!",
    officialUrl: "https://diktis.kemenag.go.id",
    officialLabel: "Info Diktis Kemenag RI"
  },
  {
    id: "bib-kemenag-lpdp",
    name: "Beasiswa Indonesia Bangkit (BIB)",
    fullName: "Kolaborasi Kemenag RI × LPDP",
    categories: ["Dalam Negeri", "Luar Negeri Umum"],
    primaryTag: "Dalam Negeri",
    organizer: "Kemenag RI & LPDP",
    level: "S1 • S2 • S3",
    benefit: "Beasiswa penuh: biaya pendidikan, biaya hidup bulanan, tunjangan buku, asuransi & transportasi.",
    benefitList: [
      "Pendanaan penuh SPP/UKT di PTKIN, PTN unggulan, maupun kampus luar negeri mitra",
      "Biaya hidup bulanan (living allowance) dan biaya kedatangan/settlement",
      "Tunjangan buku, penelitian/skripsi, serta asuransi kesehatan",
      "Jalur khusus santri/pesantren dan afirmasi bagi keluarga besar Kemenag"
    ],
    deadline: "Perkiraan: April – Juni (Tahunan)",
    santriRequirement: "Tersedia jalur khusus Santri/Prestasi & Afirmasi yang mengakui sertifikat pondok dan tahfidz.",
    generalRequirements: [
      "Warga Negara Indonesia bagian dari ekosistem Kemenag (lulusan MA/MAK/pesantren/PTKIN sesuai jenjang)",
      "Memenuhi syarat nilai rapor/IPK dan skor bahasa (khusus prodi luar negeri / kelas internasional)",
      "Memiliki LoA Unconditional atau mendaftar kampus mitra sesuai ketentuan periode berjalan",
      "Menulis esai komitmen kebangsaan dan kontribusi pasca-studi"
    ],
    selectionSteps: [
      "Registrasi akun & pemilihan skema beasiswa (Umum/Prestasi/Afirmasi) di portal BIB",
      "Seleksi administrasi dokumen & verifikasi ijazah/nilai",
      "Tes Bakat Skolastik (TBS) berbasis komputer",
      "Wawancara substansi (komitmen, rencana studi, dan moderasi beragama)"
    ],
    alumniTip: "Perhatikan perbedaan skema S1 Dalam Negeri vs Luar Negeri karena daftar kampus mitra diperbarui tiap tahun. Simpan rapi sertifikat lomba MQK, KSM, atau kepengurusan santri sebagai nilai tambah besar!",
    officialUrl: "https://beasiswa.kemenag.go.id",
    officialLabel: "Laman Resmi BIB Kemenag"
  },
  {
    id: "turkiye-burslari",
    name: "Türkiye Bursları (YTB)",
    fullName: "Beasiswa Pemerintah Turki",
    organizer: "Presidency for Turks Abroad (YTB)",
    categories: ["Luar Negeri Umum"],
    primaryTag: "Luar Negeri Umum",
    level: "S1 • S2 • S3",
    benefit: "Kuliah gratis, asrama, uang saku bulanan, asuransi, tiket pesawat PP & 1 tahun kursus bahasa Turki.",
    benefitList: [
      "Bebas penuh biaya kuliah & sudah termasuk penempatan universitas negeri/swasta terbaik Turki",
      "Akomodasi asrama mahasiswa dan uang saku bulanan",
      "Kursus intensif Bahasa Turki (TÖMER) selama 1 tahun penuh sebelum masuk jurusan",
      "Tiket pesawat pulang-pergi (saat berangkat pertama & lulus) serta asuransi kesehatan"
    ],
    deadline: "Perkiraan: 10 Januari – 20 Februari",
    santriRequirement: "Sangat ramah pengalaman organisasi pondok & kegiatan sosial; cukup siapkan surat rekomendasi Kiai/guru.",
    generalRequirements: [
      "Warga negara non-Turki dan usia di bawah 21 tahun untuk jenjang S1",
      "Rata-rata nilai rapor/ijazah minimal 70% (minimal 90% khusus Kedokteran, Kedokteran Gigi, & Farmasi)",
      "Memiliki dokumen identitas, transkrip/rapor, esai Letter of Intent, dan minimal 1–2 surat rekomendasi",
      "Tidak wajib punya sertifikat bahasa Turki di awal (IELTS/SAT hanya nilai tambah bagi program berbahasa Inggris)"
    ],
    selectionSteps: [
      "Membuat akun & melengkapi profil akademik, kegiatan sosial, serta pilihan 12 kampus/prodi",
      "Mengunggah Letter of Intent (esai motivasi) & surat rekomendasi",
      "Seleksi berkas oleh komite YTB",
      "Wawancara online/langsung di Jakarta bersama panelis Türkiye Bursları"
    ],
    alumniTip: "Turki membuka pintu sangat awal (Januari)! Jangan lupa ceritakan pengalaman khidmah, kepemimpinan asrama, atau kegiatan sosial pesantren di kolom 'Social Activities'—juri YTB sangat menyukai karakter kontributif.",
    officialUrl: "https://www.turkiyeburslari.gov.tr",
    officialLabel: "turkiyeburslari.gov.tr"
  },
  {
    id: "tahfidz-ptn-pts",
    name: "Beasiswa Tahfidz PTN/PTS",
    fullName: "Jalur Mandiri Prestasi & Tahfidz Kampus",
    organizer: "UI, UGM, IPB, Unair, UIN, UM, dll.",
    categories: ["Dalam Negeri", "Jalur Tahfidz"],
    primaryTag: "Jalur Tahfidz",
    level: "S1 / D4",
    benefit: "Potongan hingga pembebasan UKT 100%, jalur masuk khusus tanpa tes tulis umum, & bonus asrama.",
    benefitList: [
      "Akses seleksi mandiri berbasis hafalan Al-Qur'an di berbagai PTN, PTKIN, dan PTS favorit",
      "Keringanan hingga pembebasan UKT/SPP (skema bervariasi sesuai jumlah juz & evaluasi semester)",
      "Kesempatan bergabung di komunitas/UKM Tahfidz kampus untuk menjaga muraja'ah selama kuliah"
    ],
    deadline: "Perkiraan: Februari – Juni (Tiap Kampus)",
    santriRequirement: "Ada jalur hafalan Al-Qur'an (umumnya min. 5, 10, 15, hingga 30 juz) + syahadah resmi pondok.",
    generalRequirements: [
      "Lulusan MA/SMK/SMA (umumnya maksimal lulus 2–3 tahun terakhir)",
      "Memiliki syahadah/surat keterangan hafalan yang sah dari pimpinan pondok pesantren atau lembaga tahfidz",
      "Melampirkan nilai rapor serta portofolio prestasi keagamaan (MTQ/MHQ bila ada)",
      "Lulus ujian sambung ayat (tasmi'/simakan) yang diadakan kampus tujuan"
    ],
    selectionSteps: [
      "Memilih kampus tujuan yang membuka jalur Golden Ticket / Prestasi Tahfidz",
      "Pendaftaran online & unggah syahadah, video tilawah/hafalan (jika diminta), dan rekomendasi pondok",
      "Mengikuti ujian lisan tahfidz (offline atau via Zoom) bersama tim penguji kampus",
      "Pengumuman kelulusan & konfirmasi penetapan skema keringanan UKT"
    ],
    alumniTip: "Catatan penting: jangan hanya mengandalkan jumlah juz, tapi kualitas mutqin dan tajwidnya! Juga bedakan antara 'Jalur Masuk Tahfidz' dan 'Beasiswa Bebas UKT Tahfidz'—selalu cek panduan tiap universitas.",
    officialUrl: "https://snpmb.bppp.kemdikbud.go.id",
    officialLabel: "Info Kampus & SNPMB"
  },
  {
    id: "lpdp-umum",
    name: "Beasiswa LPDP",
    fullName: "Lembaga Pengelola Dana Pendidikan (Rencana S2 / BIM)",
    organizer: "Kementerian Keuangan RI",
    categories: ["Luar Negeri Umum", "Dalam Negeri"],
    primaryTag: "Luar Negeri Umum",
    level: "S2 • S3 (Rencana Jangka Panjang)",
    benefit: "Pendanaan penuh kelas dunia: biaya kuliah, living allowance, asuransi, riset, hingga tiket PP.",
    benefitList: [
      "Menanggung penuh biaya pendidikan (tuition fee), pendaftaran, dan tunjangan buku",
      "Biaya hidup bulanan kompetitif sesuai negara/kota kampus tujuan",
      "Asuransi kesehatan, biaya visa, tiket pesawat PP, & insentif publikasi/seminar internasional",
      "Tersedia skema Reguler, Afirmasi (daerah 3T/prasejahtera), dan PTUD (kampus top dunia)"
    ],
    deadline: "Perkiraan: 2 Tahap (Jan–Feb & Jun–Jul)",
    santriRequirement: "Cocok dipetakan sejak lulus MA/SMK agar IPK, bahasa, & rekam jejak khidmah matang untuk lanjut S2.",
    generalRequirements: [
      "LPDP utama ditujukan bagi lulusan D4/S1 yang ingin melanjutkan S2/S3 (untuk lulusan SMA/MA/SMK dapat memantau Beasiswa Indonesia Maju/BIB)",
      "Memiliki IPK sesuai ketentuan jalur dan sertifikat bahasa Inggris (IELTS/TOEFL iBT) bagi tujuan luar negeri",
      "Menyusun esai komitmen kembali ke Indonesia, rencana kontribusi, serta rencana pasca-studi",
      "Lolos seleksi administrasi, Tes Bakat Skolastik (TBS), dan wawancara substansi"
    ],
    selectionSteps: [
      "Persiapan bahasa Inggris, nilai akademik, dan LoA (bila ada) sejak masa kuliah S1",
      "Registrasi di portal beasiswa LPDP & pengunggahan esai kontribusi",
      "Seleksi Bakat Skolastik (penalaran verbal, kuantitatif, & pemecahan masalah)",
      "Wawancara mendalam bersama panelis akademisi & psikolog"
    ],
    alumniTip: "Walau LPDP reguler adalah beasiswa S2/S3, alumni baru MA/SMK sangat disarankan sudah mengenalnya sejak sekarang. Pilih jurusan S1 dan komunitas khidmah yang bisa menjadi cerita kuat untuk beasiswa lanjutan nanti!",
    officialUrl: "https://lpdp.kemenkeu.go.id",
    officialLabel: "lpdp.kemenkeu.go.id"
  }
];

const MENTORS_DATA = [
  {
    id: "mentor-faiz",
    name: "M. Faiz Rahman",
    greeting: "Kak Faiz",
    pondok: "Alumni PM Darussalam Gontor",
    campus: "Universitas Al-Azhar Kairo",
    major: "Syariah Islamiyah (Lc.)",
    scholarship: "Jalur Beasiswa / Seleksi Kemenag",
    track: "Timur Tengah",
    topics: ["Info Al-Azhar", "Bahasa Arab", "Surat Tazkiyah"],
    bio: "Aktif membantu adik kelas menyiapkan tes tahdid mustawa, merapikan tazkiyah pondok, dan adaptasi awal di Kairo.",
    responseTime: "Biasanya balas < 24 jam",
    phone: "6281200001001",
    initials: "FR",
    avatarTheme: "from-[#0B4F3A] to-[#1A7A5B]",
    accentRing: "ring-emerald-200"
  },
  {
    id: "mentor-nadia",
    name: "Nadia Putri Aulia",
    greeting: "Kak Nadia",
    pondok: "Alumni PP Tebuireng Jombang",
    campus: "Universitas Gadjah Mada (UGM)",
    major: "S1 Kedokteran / Gizi (PBSB)",
    scholarship: "Awardee PBSB Kemenag",
    track: "Dalam Negeri",
    topics: ["PBSB Kemenag", "Persiapan SNBT", "Jalur Tahfidz"],
    bio: "Mantan santriwati yang dulu sempat bingung antara mondok terus atau kuliah sains. Siap nemenin diskusi strategi belajar dari asrama.",
    responseTime: "Aktif malam / akhir pekan",
    phone: "6281200001002",
    initials: "NP",
    avatarTheme: "from-[#C0740C] to-[#E5A032]",
    accentRing: "ring-amber-200"
  },
  {
    id: "mentor-rayhan",
    name: "Rayhan Al-Farisi",
    greeting: "Kak Rayhan",
    pondok: "Alumni PP Darunnajah Bogor",
    campus: "Ankara University, Turki",
    major: "S1 Hubungan Internasional",
    scholarship: "Awardee Türkiye Bursları",
    track: "Luar Negeri",
    topics: ["Review Esai", "Türkiye Bursları", "CV Internasional"],
    bio: "Berangkat dari SMK/MA pesantren dengan modal organisasi OPPM & nekat belajar Inggris otodidak. Senang bantu bedah Letter of Intent!",
    responseTime: "Biasanya balas < 12 jam",
    phone: "6281200001003",
    initials: "RA",
    avatarTheme: "from-[#125E5B] to-[#268C85]",
    accentRing: "ring-teal-200"
  },
  {
    id: "mentor-salma",
    name: "Salma Khairunnisa",
    greeting: "Kak Salma",
    pondok: "Alumni PP Al-Munawwir Krapyak",
    campus: "UIN Sunan Kalijaga Yogyakarta",
    major: "S1 Ilmu Al-Qur'an & Tafsir",
    scholarship: "Beasiswa Tahfidz & BIB Kemenag",
    track: "Dalam Negeri",
    topics: ["Jalur Tahfidz", "SPAN-PTKIN", "Tips Muraja'ah"],
    bio: "Menjaga hafalan sambil aktif organisasi kampus itu sangat mungkin. Yuk ngobrol soal bagi waktu kuliah & tahfidz!",
    responseTime: "Biasanya balas < 24 jam",
    phone: "6281200001004",
    initials: "SK",
    avatarTheme: "from-[#2F5D46] to-[#56896E]",
    accentRing: "ring-emerald-200"
  },
  {
    id: "mentor-ilham",
    name: "Ilham Maulana",
    greeting: "Kak Ilham",
    pondok: "Alumni PP Lirboyo Kediri",
    campus: "Institut Teknologi Sepuluh Nopember",
    major: "S1 Teknik Informatika (SMK TKJ)",
    scholarship: "Beasiswa Prestasi / KIP-K",
    track: "Dalam Negeri",
    topics: ["Lulusan SMK", "Persiapan SNBT", "Portofolio Tech"],
    bio: "Anak SMK pesantren juga punya peluang besar masuk kampus teknologi! Biasa diskusi seputar lintas jurusan dan tips lolos UTBK.",
    responseTime: "Aktif sore & malam",
    phone: "6281200001005",
    initials: "IM",
    avatarTheme: "from-[#334E68] to-[#52606D]",
    accentRing: "ring-slate-200"
  },
  {
    id: "mentor-hana",
    name: "Hana Azzahra",
    greeting: "Kak Hana",
    pondok: "Alumni PP Darussalam Ciamis",
    campus: "Monash University / Alumni S1 UI",
    major: "S2 Kebijakan Publik",
    scholarship: "Awardee LPDP",
    track: "Luar Negeri",
    topics: ["Review Esai", "Rencana LPDP", "Simulasi Wawancara"],
    bio: "Mengawali mimpi dari ruang kelas MA di daerah hingga kuliah S2 luar negeri. Siap bantu merancang peta jalan jangka panjangmu.",
    responseTime: "Aktif akhir pekan",
    phone: "6281200001006",
    initials: "HA",
    avatarTheme: "from-[#7C4D12] to-[#B67A28]",
    accentRing: "ring-amber-200"
  }
];

const TEMPLATES_DATA = [
  {
    id: "cv-pesantren",
    title: "Template CV Lulusan Pesantren",
    subtitle: "Cara profesional menulis pengalaman OPPM/OSIS, pengurus asrama, khidmah, dan capaian tahfidz.",
    format: "Teks & Draft Siap Edit",
    fileName: "Template-CV-Lulusan-Pesantren-SantriPath.txt",
    pages: "1–2 Halaman",
    tag: "Paling Dicari",
    icon: "file-text",
    content: `====================================================
TEMPLATE CV LULUSAN PESANTREN (MA / SMK)
SantriPath — Peta Jalan Santri Menuju Kampus Impian
====================================================

[NAMA LENGKAP SESUAI IJAZAH]
[Kota Domisili], Indonesia | [Nomor WhatsApp Aktif] | [Email Profesional]
LinkedIn/Portofolio: [tautan jika ada]

RINGKASAN PROFIL
----------------------------------------------------
Lulusan [MA/SMK] [Nama Pondok Pesantren] dengan latar belakang kedisiplinan asrama,
kemampuan komunikasi [Bahasa Arab/Inggris/Indonesia], dan pengalaman kepemimpinan
santri. Memiliki minat kuat di bidang [Jurusan/Bidang Tujuan] serta berkomitmen
mengembangkan ilmu yang bermanfaat bagi masyarakat.

PENDIDIKAN
----------------------------------------------------
[Nama MA / SMK / Pondok Pesantren]                       [Tahun Masuk] – [Tahun Lulus]
Jurusan: [IPA / IPS / Keagamaan / TKJ / RPL / dll.]
- Nilai Rata-rata Rapor / Ujian: [Contoh: 89.4 / 100]
- Hafalan Al-Qur'an: [Contoh: 5 Juz / 10 Juz / 30 Juz Mutqin] (opsional)
- Karya Tulis / Tugas Akhir: "[Judul karya ilmiah atau proyek SMK]"

PENGALAMAN ORGANISASI & KEPEMIMPINAN PONDOK
----------------------------------------------------
[Jabatan — contoh: Ketua Bagian Bahasa / Sekretaris OPPM]  [Tahun] – [Tahun]
[Nama Organisasi Pondok Pesantren]
- Mengoordinasikan program harian bagi [jumlah] santri untuk meningkatkan kedisiplinan
  dan budaya literasi / percakapan bahasa asing.
- Memimpin tim beranggotakan [jumlah] pengurus dalam menyukseskan acara tahunan
  [Nama Acara] yang dihadiri [jumlah] peserta.
- Tip SantriPath: Terjemahkan istilah lokal! Misalnya "Bagian Keamanan" -> "Student
  Discipline & Dormitory Coordinator", "Musyrif" -> "Dormitory Mentor".

PENGALAMAN KHIDMAH & KEGIATAN SOSIAL
----------------------------------------------------
[Peran — contoh: Relawan Mengajar TPA / Panitia Bakti Sosial]  [Tahun]
[Nama Lembaga / Desa Binaan]
- Mengajar baca tulis Al-Qur'an dan literasi dasar kepada [jumlah] anak usia SD.
- Mengelola penggalangan dana/logistik bersama tim untuk membantu [sasaran kegiatan].

PRESTASI & SERTIFIKASI
----------------------------------------------------
- Juara [Peringkat], [Nama Lomba: KSM / MQK / MHQ / LKS SMK / Pidato], [Tahun]
- Sertifikat [Bahasa Arab / Inggris / TOEFL / Kompetensi Kejuruan BNSP], [Skor/Tahun]
- Syahadah Hafalan Al-Qur'an [Jumlah] Juz dari [Nama Pondok Pesantren], [Tahun]

KEAHLIAN
----------------------------------------------------
- Bahasa: Indonesia (Aktif), Arab (Aktif/Menengah), Inggris (Aktif/Menengah)
- Teknis: Microsoft Office / Google Workspace, [Canva / Coding / Desain / Editing]
- Karakter: Kepemimpinan asrama, manajemen waktu, public speaking, kerja tim`
  },
  {
    id: "surat-rekomendasi",
    title: "Contoh Surat Rekomendasi Pimpinan Pondok / Kiai",
    subtitle: "Format resmi berkop pesantren yang siap disesuaikan untuk PBSB, Al-Azhar, atau beasiswa luar negeri.",
    format: "Template Resmi",
    fileName: "Contoh-Surat-Rekomendasi-Pondok-SantriPath.txt",
    pages: "1 Halaman",
    tag: "Wajib Daftar",
    icon: "award",
    content: `====================================================
CONTOH SURAT REKOMENDASI PIMPINAN PONDOK / KIAI
(Cetak pada Kertas Berkop Resmi Pondok Pesantren)
====================================================

[KOP SURAT RESMI PONDOK PESANTREN]
[Alamat Lengkap Pondok, Kode Pos, Telepon, Email/Website]
----------------------------------------------------

SURAT REKOMENDASI
Nomor: [Nomor Surat / Kode Pondok / Bulan / Tahun]

Yang bertanda tangan di bawah ini:
Nama        : [Nama Lengkap Pimpinan Pondok / Kepala Madrasah]
Jabatan     : [Pengasuh / Pimpinan Pondok / Kepala MA/SMK]
Instansi    : [Nama Pondok Pesantren]

Dengan ini memberikan rekomendasi kepada santri kami:
Nama Lengkap : [Nama Lengkap Santri sesuai Ijazah/Paspor]
NISN / NIK   : [Nomor NISN / NIK]
Kelas / Tahun: [Kelas XII / Alumni Tahun 2026]
Program Studi: [IPA / IPS / Keagamaan / Kompetensi SMK]

Sepanjang menempuh pendidikan dan tinggal di asrama [Nama Pondok Pesantren] selama
[jumlah] tahun, yang bersangkutan menunjukkan akhlak yang baik, kedisiplinan tinggi,
kemauan belajar yang kuat, serta aktif dalam kegiatan [sebutkan organisasi / khidmah /
tahfidz — contoh: kepengurusan OPPM dan pembimbingan hafalan Al-Qur'an].

Kami menilai yang bersangkutan memiliki kapasitas akademik dan kematangan karakter
untuk mengikuti seleksi serta menempuh pendidikan tinggi pada:
Program Beasiswa : [Contoh: PBSB Kemenag / Türkiye Bursları / Universitas Al-Azhar]
Kampus / Jurusan : [Nama Kampus / Jurusan Tujuan]

Besar harapan kami Bapak/Ibu panitia seleksi dapat mempertimbangkan yang bersangkutan
sebagai penerima beasiswa. Atas perhatian dan kerja samanya, kami ucapkan terima kasih.

[Kota], [Tanggal Bulan Tahun]
Hormat kami,
[Jabatan Pimpinan Pondok / Kiai]

[Tanda Tangan & Stempel Basah Resmi Pondok]

([Nama Lengkap & Gelar])
NIP/NIY: [Jika ada]

---
CATATAN SANTRIPATH:
1. Untuk Al-Azhar / UI Madinah: minta bantuan ustadz bahasa Arab menerjemahkan ke format Tazkiyah resmi.
2. Untuk Türkiye Bursları / kampus luar negeri: lampirkan versi Bahasa Inggris beserta kontak resmi pemberi rekomendasi (email/telepon aktif).`
  },
  {
    id: "motivation-letter",
    title: "Draft Motivation Letter Beasiswa",
    subtitle: "Kerangka esai kuat berbasis cerita santri: dari latar pondok menuju kontribusi nyata untuk masyarakat.",
    format: "Panduan + Contoh Esai",
    fileName: "Draft-Motivation-Letter-Beasiswa-SantriPath.txt",
    pages: "500–700 Kata",
    tag: "Anti Bingung",
    icon: "pen-tool",
    content: `====================================================
KERANGKA & DRAFT MOTIVATION LETTER BEASISWA
Struktur 4 Paragraf yang Disukai Reviewer
====================================================

PARAGRAF 1 — HOOK & LATAR BELAKANG (Siapa dirimu?)
[Mulai dari 1 pengalaman konkret di pondok atau daerah asal yang memicu mimpimu.]

Contoh:
"Tumbuh dan menempuh pendidikan selama enam tahun di [Nama Pondok Pesantren] di
[Nama Kota] mengajarkan saya bahwa ilmu tidak berhenti di dinding kelas. Saat dipercaya
sebagai [peran, misal: koordinator belajar santri baru / teknisi lab SMK pondok], saya
melihat langsung bagaimana [masalah nyata yang kamu temui — contoh: keterbatasan akses
teknologi / literasi kesehatan / ekonomi umat]."

PARAGRAF 2 — KESIAPAN AKADEMIK & PENGALAMAN (Mengapa kamu pantas?)
[Sambungkan prestasi, nilai rapor, tahfidz, atau organisasi dengan jurusan tujuan.]

Contoh:
"Pengalaman tersebut mendorong saya menekuni [mata pelajaran / proyek / lomba] dan
berhasil meraih [prestasi konkret]. Kehidupan berasrama juga membentuk ketahanan diri,
manajemen waktu, serta kemampuan bekerja sama dengan teman dari berbagai daerah di
Indonesia. Nilai-nilai ini menjadi modal penting untuk beradaptasi dengan ritme belajar
di [Nama Universitas]."

PARAGRAF 3 — ALASAN MEMILIH JURUSAN & KAMPUS (Kenapa di sini?)
[Sebutkan 1–2 hal spesifik dari kurikulum/fasilitas/program kampus.]

Contoh:
"Saya memilih program [Nama Jurusan] di [Nama Universitas] karena fokus keilmuannya
pada [bidang spesifik, misal: ekonomi syariah digital / teknik lingkungan / studi tafsir
kontemporer] sangat relevan dengan isu yang ingin saya pelajari. Dukungan beasiswa
[Nama Beasiswa] akan memungkinkan saya belajar secara optimal sekaligus berkontribusi
dalam komunitas akademik internasional."

PARAGRAF 4 — RENCANA KONTRIBUSI & PENUTUP (Apa dampakmu setelah lulus?)
[Tulis rencana realistis jangka pendek (1–3 tahun) dan jangka panjang (5+ tahun).]

Contoh:
"Setelah menyelesaikan studi, saya berkomitmen kembali untuk mengembangkan [proyek
konkret, misal: kurikulum literasi digital untuk pesantren daerah / layanan konsultasi
usaha kecil syariah] bersama jaringan alumni pondok dan masyarakat setempat. Dengan
bekal ilmu, adab, dan semangat khidmah, saya siap bertumbuh menjadi bagian dari
penerima beasiswa [Nama Beasiswa] yang membawa manfaat luas."

TIPS REVIEW CEPAT:
- Hindari kalimat terlalu umum seperti "Saya sangat berharap bisa diterima karena saya butuh biaya". Fokuslah pada POTENSI & KONTRIBUSI.
- Pastikan panjang tulisan mengikuti batas kata portal (biasanya 300–500 kata atau 3000 karakter).`
  },
  {
    id: "checklist-dokumen",
    title: "Checklist Dokumen Lulus MA/SMK",
    subtitle: "Daftar periksa praktis berkas wajib (dalam negeri & luar negeri) agar tidak ada yang tertinggal saat daftar.",
    format: "Checklist Praktis",
    fileName: "Checklist-Dokumen-Lulus-MA-SMK-SantriPath.txt",
    pages: "Siap Cetak",
    tag: "Wajib Simpan",
    icon: "check-square",
    content: `====================================================
CHECKLIST DOKUMEN LULUSAN MA / SMK PESANTREN
Scan Rapi (PDF Warna) & Simpan di Cloud (Google Drive)
====================================================

A. DOKUMEN IDENTITAS PRIBADI
[ ] e-KTP atau Kartu Pelajar (untuk pendaftar < 17 tahun)
[ ] Kartu Keluarga (KK) terbaru
[ ] Akta Kelahiran (pastikan ejaan nama sama dengan ijazah!)
[ ] Pasfoto terbaru latar merah & biru (resmi, rapi, format JPG/PNG)
[ ] Paspor aktif (WAJIB untuk Timur Tengah & Luar Negeri; masa berlaku min. 18 bulan)

B. DOKUMEN AKADEMIK & PESANTREN
[ ] Rapor MA/SMK semester 1–5 (sudah dilegalisir sekolah)
[ ] Surat Keterangan Lulus (SKL) / Ijazah Asli & Transkrip Nilai
[ ] Bukti Nomor Induk Siswa Nasional (NISN) & status EMIS/Dapodik aktif
[ ] Surat Keterangan Santri Aktif / Alumni dari Pondok Pesantren
[ ] Surat Rekomendasi / Tazkiyah dari Pimpinan Pondok / Kiai / Wali Kelas
[ ] Syahadah / Surat Keterangan Hafalan Al-Qur'an (khusus jalur Tahfidz / Timur Tengah)

C. DOKUMEN PENDUKUNG BEASISWA
[ ] CV / Daftar Riwayat Hidup terbaru (format PDF)
[ ] Motivation Letter / Esai Rencana Studi
[ ] Sertifikat Lomba / Organisasi / Khidmah / Kompetensi SMK (pilih yang paling relevan)
[ ] Sertifikat Bahasa (TOEFL/IELTS/Duolingo/TOAFL — bila disyaratkan)
[ ] Surat Keterangan Penghasilan Orang Tua / KIP / DTKS (khusus jalur afirmasi)
[ ] Surat Keterangan Sehat dari Dokter / RS / Puskesmas

D. KHUSUS LUAR NEGERI (BILA LOLOS / DISYARATKAN)
[ ] Terjemahan Tersumpah (Bahasa Inggris atau Bahasa Arab) untuk ijazah, rapor, akta
[ ] Legalisasi / Apostille Kemenkumham & Kemenlu (sesuai aturan negara tujuan)
[ ] Letter of Acceptance (LoA) jika jalur beasiswa mewajibkan

TIPS PENAMAAN FILE:
Gunakan pola rapi tanpa spasi berantakan, contoh:
01_Ijazah_AhmadFauzan.pdf
02_SuratRekomendasiPondok_AhmadFauzan.pdf
03_CV_AhmadFauzan.pdf`
  }
];
