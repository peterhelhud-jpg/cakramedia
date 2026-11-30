// Ubah angka/teks versi ini setiap kali menambah berita baru agar langsung muncul
const BERITA_BARU_VERSION = "2026-11-30-v4";

const BERITA_BARU = [
  // === 3 ARTIKEL NASIONAL BARU ===
  {
    id: "nas-04",
    category: "Nasional",
    title: "Digitalisasi Layanan Publik Daerah Diperluas untuk Percepat Perizinan UMKM",
    excerpt: "Pemerintah daerah mengintegrasikan sistem perizinan daring terpadu guna memangkas waktu pengurusan izin usaha mikro dan kecil.",
    author: "Redaksi Nasional",
    date: "30 Nov 2026, 16:40 WIB",
    views: 2890,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    content: [
      "PALANGKA RAYA — Transformasi digital pelayanan publik terus diperluas ke berbagai kabupaten dan kota untuk memudahkan pelaku usaha mikro, kecil, dan menengah (UMKM) mengakses perizinan resmi.",
      "Melalui portal terpadu berbasis daring, pelaku usaha kini dapat mengurus nomor induk berusaha hingga sertifikasi produk tanpa harus berpindah-pindah loket.",
      "Langkah ini diharapkan mendorong pertumbuhan ekonomi lokal sekaligus memperluas akses pembiayaan perbankan bagi pelaku usaha daerah."
    ]
  },
  {
    id: "nas-05",
    category: "Nasional",
    title: "Program Swasembada Pangan Fokuskan Modernisasi Irigasi dan Pupuk Tepat Sasaran",
    excerpt: "Kementerian Pertanian menargetkan peningkatan indeks pertanaman di sentra produksi padi luar Pulau Jawa.",
    author: "Ekonomi & Nasional",
    date: "30 Nov 2026, 17:10 WIB",
    views: 3150,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Pemerintah memprioritaskan rehabilitasi jaringan irigasi tersier dan distribusi pupuk bersubsidi tepat sasaran guna menjaga produksi beras nasional menjelang pergantian tahun.",
      "Sejumlah lahan pertanian produktif di Kalimantan dan Sumatera mendapatkan dukungan alat mesin pertanian modern untuk mempercepat masa tanam dan panen.",
      "Upaya tersebut ditargetkan mampu menjaga cadangan pangan pemerintah tetap aman sekaligus menstabilkan harga di tingkat konsumen."
    ]
  },
  {
    id: "nas-06",
    category: "Nasional",
    title: "Kementerian Pendidikan Siapkan Beasiswa Talenta Digital untuk Mahasiswa Daerah",
    excerpt: "Program pelatihan intensif pemrograman, keamanan siber, dan kecerdasan buatan dibuka untuk perguruan tinggi di seluruh Indonesia.",
    author: "Redaksi Nasional",
    date: "30 Nov 2026, 17:45 WIB",
    views: 2640,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Pemerintah meluncurkan skema beasiswa dan pelatihan talenta digital yang menyasar mahasiswa dari berbagai perguruan tinggi negeri maupun swasta di luar Pulau Jawa.",
      "Kurikulum program mencakup pengembangan perangkat lunak, analisis data, serta proyek kolaborasi bersama industri teknologi nasional.",
      "Lulusan program ini akan memperoleh sertifikasi kompetensi industri yang dapat langsung digunakan saat memasuki dunia kerja."
    ]
  },

  // === 3 ARTIKEL ENTERTAINMENT BARU ===
  {
    id: "ent-03",
    category: "Entertainment",
    title: "Serial Drama Sejarah Nusantara Siap Tayang Serentak di Platform Streaming Desember Ini",
    excerpt: "Mengangkat kisah pelayaran dan perdagangan maritim abad ke-15, serial ini melibatkan ratusan kru dan perajin kostum tradisional.",
    author: "Hiburan & Budaya",
    date: "30 Nov 2026, 16:20 WIB",
    views: 3180,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Industri serial lokal kembali menghadirkan produksi berskala besar lewat serial drama sejarah berlatar kejayaan maritim Nusantara.",
      "Proses syuting dilakukan di beberapa lokasi pesisir dengan membangun replika kapal kayu tradisional serta melibatkan sejarawan sebagai konsultan naskah.",
      "Serial delapan episode tersebut dijadwalkan tayang perdana pada pertengahan Desember 2026."
    ]
  },
  {
    id: "ent-04",
    category: "Entertainment",
    title: "Pameran Seni Digital dan Instalasi Cahaya di Jakarta Tarik Puluhan Ribu Pengunjung",
    excerpt: "Perpaduan seni visual interaktif dan tata suara modern menghadirkan pengalaman imersif bagi penikmat seni akhir pekan.",
    author: "Hiburan & Budaya",
    date: "30 Nov 2026, 17:00 WIB",
    views: 2490,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Pameran seni media baru bertajuk cahaya dan ruang digital mencatatkan lonjakan pengunjung sejak dibuka akhir pekan lalu.",
      "Sebanyak 18 seniman visual menampilkan instalasi proyeksi interaktif yang merespons gerakan pengunjung secara langsung.",
      "Pameran ini masih akan berlangsung hingga akhir Desember dengan jadwal sesi diskusi terbuka bersama para kreator."
    ]
  },
  {
    id: "ent-05",
    category: "Entertainment",
    title: "Album Kompilasi Musik Akustik Tanah Air Rajai Tangga Lagu Streaming Pekan Ini",
    excerpt: "Aransemen sederhana dengan lirik puitis membuat karya para musisi muda ini digemari pendengar lintas usia.",
    author: "Hiburan & Budaya",
    date: "30 Nov 2026, 18:05 WIB",
    views: 2730,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Tren musik akustik dan folk kembali menguat setelah album kompilasi karya musisi independen Indonesia menempati posisi puncak daftar putar populer pekan ini.",
      "Rekaman yang digarap secara langsung dengan instrumen gitar akustik dan piano tersebut dipuji karena kejernihan produksi serta kedekatan nuansa lagunya.",
      "Sejumlah lagu dari album tersebut juga banyak digunakan sebagai latar konten kreatif di media sosial."
    ]
  },

  // === 3 ARTIKEL OLAHRAGA BARU ===
  {
    id: "ola-04",
    category: "Olahraga",
    title: "Tim Balap Sepeda Indonesia Borong Tiga Medali di Kejuaraan Trek Asia 2026",
    excerpt: "Nomor sprint dan keirin menjadi penyumbang medali utama bagi kontingen Merah Putih pada hari terakhir perlombaan.",
    author: "Redaksi Olahraga",
    date: "30 Nov 2026, 16:35 WIB",
    views: 2940,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80",
    content: [
      "NILAI — Kontingen balap sepeda Indonesia menutup kiprah di Kejuaraan Trek Asia 2026 dengan torehan satu medali emas dan dua perak.",
      "Catatan waktu terbaik tercipta di nomor sprint beregu putra setelah para pembalap Indonesia unggul tipis atas wakil tuan rumah di putaran final.",
      "Hasil ini menjadi modal penting dalam pengumpulan poin kualifikasi menuju kejuaraan dunia tahun depan."
    ]
  },
  {
    id: "ola-05",
    category: "Olahraga",
    title: "Persaingan Proliga 2027 Memanas, Klub-Klub Mulai Umumkan Pemain Asing Andalan",
    excerpt: "Sektor outside hitter dan opposite menjadi posisi paling banyak diburu tim peserta menjelang musim baru.",
    author: "Redaksi Olahraga",
    date: "30 Nov 2026, 17:25 WIB",
    views: 3340,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Menjelang bergulirnya kompetisi bola voli kasta tertinggi tanah air, sejumlah klub mulai memperkenalkan rekrutan pemain asing untuk memperkuat daya gedor.",
      "Latihan bersama dan uji tanding pramusim dijadwalkan berlangsung mulai awal Desember guna mematangkan kekompakan antara pemain lokal dan legiun asing.",
      "Pengamat voli nasional memprediksi persaingan perebutan tiket empat besar musim ini akan berlangsung jauh lebih ketat."
    ]
  },
  {
    id: "ola-06",
    category: "Olahraga",
    title: "Atlet Panjat Tebing Indonesia Pertajam Rekor Kecepatan di Simulasi Pelatnas",
    excerpt: "Program latihan daya ledak dan akurasi pijakan membuahkan peningkatan catatan waktu di nomor speed.",
    author: "Redaksi Olahraga",
    date: "30 Nov 2026, 18:15 WIB",
    views: 3080,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1000&q=80",
    content: [
      "BEKASI — Tim nasional panjat tebing Indonesia menggelar simulasi pertandingan tertutup sebagai bagian dari evaluasi akhir tahun.",
      "Pada nomor speed putra dan putri, para atlet berhasil mencatatkan waktu di bawah lima detik dengan tingkat konsistensi tinggi.",
      "Tim pelatih terus memantau pemulihan otot dan kebugaran atlet agar tetap berada dalam kondisi puncak menghadapi seri pembuka Piala Dunia."
    ]
  },

  // === 3 ARTIKEL SEPAK BOLA BARU ===
  {
    id: "bol-05",
    category: "Sepak Bola",
    title: "Pelatih Timnas Indonesia Panggil 26 Pemain untuk Pemusatan Latihan Desember",
    excerpt: "Kombinasi pemain liga domestik dan penggawa yang berkarier di luar negeri disiapkan untuk laga uji coba internasional.",
    author: "Desk Sepak Bola",
    date: "30 Nov 2026, 16:50 WIB",
    views: 4680,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Tim pelatih Timnas Indonesia resmi merilis daftar 26 pemain yang dipanggil mengikuti pemusatan latihan pada awal Desember 2026.",
      "Sejumlah pemain muda yang tampil menonjol di kompetisi domestik mendapat kesempatan bergabung bersama para pemain langganan tim nasional.",
      "Pemusatan latihan difokuskan pada transisi permainan cepat serta organisasi pertahanan menghadapi lawan dengan karakter fisik kuat."
    ]
  },
  {
    id: "bol-06",
    category: "Sepak Bola",
    title: "Persaingan Papan Atas Liga Champions 2026/2027 Makin Ketat Jelang Matchday Keenam",
    excerpt: "Enam klub raksasa Eropa bersaing memperebutkan posisi delapan besar demi tiket lolos otomatis ke babak 16 besar.",
    author: "Desk Sepak Bola",
    date: "30 Nov 2026, 17:35 WIB",
    views: 4290,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80",
    content: [
      "NYON — Klasemen fase liga Liga Champions musim 2026/2027 memasuki fase krusial menjelang bergulirnya pertandingan keenam pekan depan.",
      "Selisih poin yang sangat tipis di papan atas membuat setiap laga penentu memiliki dampak besar terhadap peluang lolos otomatis ke fase gugur.",
      "Sejumlah partai besar antara wakil Inggris, Spanyol, dan Italia diprediksi menjadi sorotan utama penggemar sepak bola dunia."
    ]
  },
  {
    id: "bol-07",
    category: "Sepak Bola",
    title: "Akademi Sepak Bola Usia Muda Gelar Turnamen Nasional di Empat Kota Besar",
    excerpt: "Ajang pembinaan berjenjang ini menjadi wadah pemantauan bakat bagi pemain kelompok umur U-16 dan U-18.",
    author: "Liga Indonesia",
    date: "30 Nov 2026, 18:20 WIB",
    views: 2910,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=1000&q=80",
    content: [
      "SURABAYA — Kompetisi sepak bola kelompok umur tingkat nasional resmi bergulir serentak di empat kota sebagai bagian dari program pembinaan berkelanjutan.",
      "Setiap tim diwajibkan menurunkan pemain binaan akademi lokal dengan regulasi menit bermain yang merata.",
      "Tim pemandu bakat nasional turut hadir memantau perkembangan teknik dasar dan kecerdasan taktik para pemain muda."
    ]
  },

  // === 10 ARTIKEL INTERNASIONAL ===
  {
    id: "int-03",
    category: "Internasional",
    title: "Gempa Magnitudo 7,5 Guncang Perairan Dekat Alaska, Peringatan Tsunami Sempat Dikeluarkan",
    excerpt: "Guncangan kuat terjadi di lepas pantai Alaska pada Senin pagi dan memicu peringatan dini tsunami bagi wilayah pesisir.",
    author: "Desk Internasional",
    date: "30 Nov 2026, 11:10 WIB",
    views: 3420,
    isHeadline: true,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
    content: [
      "ANCHORAGE — Gempa bumi berkekuatan magnitudo 7,5 mengguncang kawasan perairan di dekat Alaska pada Senin pagi waktu setempat, memicu peringatan dini gelombang tsunami bagi sejumlah komunitas pesisir.",
      "Otoritas pemantau seismologi dan badan penanggulangan darurat segera meminta warga di zona pesisir rendah untuk menjauhi garis pantai sementara sensor gelombang laut dipantau secara ketat.",
      "Tim tanggap darurat setempat masih melakukan pendataan dampak getaran pada infrastruktur pelabuhan dan jaringan kelistrikan di sekitar episentrum."
    ]
  },
  {
    id: "int-04",
    category: "Internasional",
    title: "Israel Izinkan Kontingen Pertama Pasukan Stabilisasi Internasional Masuk Gaza",
    excerpt: "Langkah ini ditempuh sebagai tahap uji coba awal dalam kerangka rencana perdamaian dan stabilisasi kawasan.",
    author: "Desk Internasional",
    date: "30 Nov 2026, 10:15 WIB",
    views: 3890,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=1000&q=80",
    content: [
      "YERUSALEM — Kementerian Luar Negeri Israel menyatakan akan menerima kedatangan kontingen pertama Pasukan Stabilisasi Internasional (ISF) ke Jalur Gaza dalam skema tahap uji coba awal.",
      "Keputusan tersebut diambil di tengah dorongan diplomatik internasional untuk membuka jalur kemajuan rencana perdamaian dan pemulihan keamanan di kawasan.",
      "Sementara itu, delegasi Dewan Perdamaian dijadwalkan menggelar pertemuan lanjutan di Washington guna membahas mekanisme pengawasan di lapangan."
    ]
  },
  {
    id: "int-05",
    category: "Internasional",
    title: "Ketegangan di Selat Hormuz Meningkat Usai Insiden Kapal Tanpa Awak dan Ranjau Laut",
    excerpt: "Komando Pusat AS melaporkan penghancuran kapal permukaan tanpa awak di jalur pelayaran energi paling strategis dunia.",
    author: "Desk Internasional",
    date: "30 Nov 2026, 11:45 WIB",
    views: 4150,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1000&q=80",
    content: [
      "DUBAI — Situasi keamanan maritim di Selat Hormuz kembali menjadi sorotan setelah Komando Pusat Amerika Serikat (CENTCOM) menyatakan telah menghancurkan kapal permukaan tanpa awak di jalur perairan strategis tersebut.",
      "Operasi pencegatan dilakukan setelah kapal tanpa awak itu terdeteksi bergerak di rute pelayaran utama distribusi minyak dan gas global.",
      "Insiden ini membuat perusahaan pelayaran internasional meningkatkan kewaspadaan saat melintasi perairan Teluk."
    ]
  },
  {
    id: "int-06",
    category: "Internasional",
    title: "Blok Kanan Spanyol Menangi Mayoritas Mutlak dalam Hasil Sementara Pemilu",
    excerpt: "Hasil penghitungan suara sementara membuka jalan bagi pergeseran peta politik baru di parlemen Spanyol.",
    author: "Desk Internasional",
    date: "30 Nov 2026, 12:30 WIB",
    views: 2610,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=1000&q=80",
    content: [
      "MADRID — Koalisi blok sayap kanan Spanyol meraih mayoritas mutlak berdasarkan hasil penghitungan sementara pemilihan umum yang dirilis otoritas pemilu setempat.",
      "Perolehan kursi tersebut menandai berakhirnya era pemerintahan Perdana Menteri Pedro Sanchez dan membuka babak baru pembentukan kabinet di Madrid.",
      "Para analis politik Eropa menilai perubahan arah kebijakan fiskal dan imigrasi Spanyol akan menjadi agenda utama parlemen baru."
    ]
  },
  {
    id: "int-07",
    category: "Internasional",
    title: "Indeks KOSPI Korea Selatan Melonjak Lebih dari 3 Persen Usai Dana Dukungan Pasar Diperluas",
    excerpt: "Langkah pemerintah Seoul memperluas instrumen stabilisasi langsung disambut reli saham teknologi dan manufaktur.",
    author: "Ekonomi Global",
    date: "30 Nov 2026, 10:50 WIB",
    views: 2430,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1000&q=80",
    content: [
      "SEOUL — Bursa saham Korea Selatan menguat tajam pada perdagangan Senin setelah indeks acuan KOSPI melonjak lebih dari 3 persen.",
      "Kenaikan tersebut dipicu kebijakan pemerintah Korea Selatan yang memperluas dana dukungan pasar guna menjaga likuiditas dan kepercayaan investor institusi.",
      "Saham-saham sektor semikonduktor dan kecerdasan buatan menjadi motor utama penguatan indeks sepanjang sesi perdagangan."
    ]
  },
  {
    id: "int-08",
    category: "Internasional",
    title: "Vietnam dan China Bangun Kawasan Pabrik Mobil, Semikonduktor, dan Robot di Dekat Hanoi",
    excerpt: "Proyek manufaktur terpadu ini dirancang untuk memperkuat rantai pasok teknologi tinggi di Asia Tenggara.",
    author: "Desk Internasional",
    date: "30 Nov 2026, 09:40 WIB",
    views: 2790,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1000&q=80",
    content: [
      "HANOI — Kerja sama industri lintas batas antara Vietnam dan China memasuki fase baru lewat pembangunan kompleks pabrik otomotif, semikonduktor, dan robotika di dekat Hanoi.",
      "Fasilitas terintegrasi tersebut ditargetkan menjadi pusat perakitan komponen cerdas serta otomasi industri untuk pasar ekspor regional.",
      "Pemerintah Vietnam menyiapkan dukungan infrastruktur logistik dan kawasan berikat guna mempercepat operasional pabrik."
    ]
  },
  {
    id: "int-09",
    category: "Internasional",
    title: "Gubernur Bank Sentral Jepang Sinyalkan Kenaikan Suku Bunga pada Desember",
    excerpt: "Imbal hasil obligasi pemerintah Jepang tenor 10 tahun ikut melonjak merespons sinyal pengetatan moneter BOJ.",
    author: "Ekonomi Global",
    date: "30 Nov 2026, 09:30 WIB",
    views: 2280,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=1000&q=80",
    content: [
      "TOKYO — Gubernur Bank Sentral Jepang (BOJ) memberikan sinyal kuat mengenai peluang kenaikan suku bunga acuan pada pertemuan kebijakan bulan Desember mendatang.",
      "Pernyataan tersebut langsung mendorong lonjakan imbal hasil obligasi pemerintah Jepang tenor 10 tahun dan memicu penguatan nilai tukar yen di pasar Asia.",
      "Pelaku pasar keuangan kini mencermati data inflasi dan pertumbuhan upah domestik Jepang sebagai penentu besaran penyesuaian suku bunga."
    ]
  },
  {
    id: "int-10",
    category: "Internasional",
    title: "Perusahaan Antariksa India Astrobase Raih Pendanaan Rp1,38 Triliun untuk Roket Komersial",
    excerpt: "Dana segar ini dialokasikan untuk mempercepat uji coba peluncuran roket angkut satelit berbiaya efisien.",
    author: "Sains & Dunia",
    date: "30 Nov 2026, 13:05 WIB",
    views: 2650,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?auto=format&fit=crop&w=1000&q=80",
    content: [
      "BENGALURU — Perusahaan rintisan antariksa asal India, Astrobase, mengamankan pendanaan baru senilai setara Rp1,38 triliun untuk mengembangkan roket peluncur komersial.",
      "Modal tersebut akan digunakan untuk merampungkan fasilitas uji mesin propulsi serta mempersiapkan misi peluncuran satelit orbit rendah.",
      "Sektor antariksa swasta India terus menarik minat investor global seiring meningkatnya kebutuhan peluncuran satelit komunikasi komersial."
    ]
  },
  {
    id: "int-11",
    category: "Internasional",
    title: "ASEAN+3 Bentuk Kelompok Kerja untuk Jajaki Sistem Pembayaran Aset Digital Lintas Batas",
    excerpt: "Inisiatif regional ini bertujuan memetakan standar keamanan, regulasi, dan efisiensi transaksi keuangan antarnegara.",
    author: "Ekonomi Global",
    date: "30 Nov 2026, 08:40 WIB",
    views: 2510,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1000&q=80",
    content: [
      "SINGAPURA — Negara-negara anggota ASEAN+3 resmi membentuk kelompok kerja khusus untuk mengkaji kerja sama pembayaran berbasis aset digital lintas batas.",
      "Forum ini akan mengevaluasi aspek perlindungan konsumen, tata kelola risiko sistemik, serta interoperabilitas sistem pembayaran regional.",
      "Langkah ini melanjutkan agenda integrasi keuangan kawasan agar transaksi perdagangan dan pariwisata antarnegara semakin efisien."
    ]
  },
  {
    id: "int-12",
    category: "Internasional",
    title: "Huawei Raih Penghargaan Solusi Konektivitas di Ajang Africa Tech Festival 2026",
    excerpt: "Teknologi backhaul gelombang mikro 5G dinilai mempercepat perluasan jaringan internet berkecepatan tinggi di wilayah terpencil.",
    author: "Teknologi Dunia",
    date: "30 Nov 2026, 14:40 WIB",
    views: 2190,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1000&q=80",
    content: [
      "CAPE TOWN — Solusi jaringan backhaul gelombang mikro 5G milik Huawei meraih penghargaan kategori konektivitas dalam ajang Africa Tech Festival 2026 di Cape Town, Afrika Selatan.",
      "Teknologi tersebut dirancang untuk menghadirkan kapasitas transmisi data berkecepatan tinggi tanpa bergantung sepenuhnya pada penarikan kabel serat optik jarak jauh.",
      "Para operator telekomunikasi menilai inovasi ini membantu mempercepat pemerataan akses digital di wilayah yang memiliki tantangan geografis."
    ]
  },

  // === ARTIKEL TAMBAHAN SEBELUMNYA ===
  {
    id: "bol-03",
    category: "Sepak Bola",
    title: "Persita Naik ke Peringkat Dua Klasemen Usai Taklukkan Persib 2-1",
    excerpt: "Dua gol cepat di babak pertama memastikan kemenangan penting bagi tuan rumah Pendekar Cisadane.",
    author: "Liga Indonesia",
    date: "30 Nov 2026, 08:05 WIB",
    views: 4120,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?auto=format&fit=crop&w=1000&q=80",
    content: [
      "TANGERANG — Persita Tangerang berhasil mengamankan tiga poin penting setelah menundukkan Persib Bandung dengan skor tipis 2-1 dalam lanjutan kompetisi kasta tertinggi tanah air.",
      "Tampil agresif sejak menit awal, Persita mencetak dua gol cepat di babak pertama sebelum Persib memperkecil ketertinggalan lewat skema serangan balik.",
      "Tambahan tiga poin ini mendongkrak posisi Persita ke peringkat kedua klasemen sementara."
    ]
  },
  {
    id: "nas-03",
    category: "Nasional",
    title: "Pembangunan Infrastruktur Konektivitas Kalimantan Dipercepat Jelang 2027",
    excerpt: "Peningkatan ruas jalan penghubung dan jaringan logistik daerah terus digenjot untuk menekan biaya distribusi barang.",
    author: "Redaksi Nasional",
    date: "30 Nov 2026, 12:15 WIB",
    views: 2980,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1000&q=80",
    content: [
      "PALANGKA RAYA — Pemerintah mempercepat penyelesaian sejumlah ruas jalan strategis dan fasilitas logistik di wilayah Kalimantan guna memperlancar arus distribusi pangan dan bahan bangunan.",
      "Koordinasi lintas instansi di tingkat provinsi dan pusat difokuskan pada pemerataan akses antarwilayah serta dukungan terhadap sentra pertanian dan UMKM.",
      "Dengan konektivitas yang lebih baik, waktu tempuh pengiriman antarkota diharapkan semakin singkat dan stabilitas harga kebutuhan pokok lebih terjaga."
    ]
  },
  {
    id: "int-02",
    category: "Internasional",
    title: "Pasar Semikonduktor Global Catat Pemulihan Kuat pada Kuartal Akhir 2026",
    excerpt: "Permintaan cip komputasi dan perangkat pintar mendorong kenaikan pengiriman ekspor teknologi di Asia.",
    author: "Desk Internasional",
    date: "30 Nov 2026, 13:20 WIB",
    views: 2540,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    content: [
      "SEOUL — Industri semikonduktor global menunjukkan tren pemulihan solid pada penghujung tahun 2026 seiring meningkatnya kebutuhan pusat data dan perangkat mobile generasi baru.",
      "Pabrikan di Asia Timur melaporkan peningkatan pesanan dari sektor otomotif elektrifikasi serta infrastruktur jaringan berkecepatan tinggi.",
      "Pengamat ekonomi menilai siklus pertumbuhan teknologi ini turut memberi sentimen positif bagi perdagangan kawasan Asia-Pasifik."
    ]
  },
  {
    id: "ent-02",
    category: "Entertainment",
    title: "Festival Musik & Seni Independen Sambut Ratusan Musisi Daerah Akhir Pekan Ini",
    excerpt: "Ajang tahunan ini memberi ruang tampil bagi band indie, penari kontemporer, dan kreator visual lokal.",
    author: "Hiburan & Budaya",
    date: "30 Nov 2026, 14:00 WIB",
    views: 2860,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80",
    content: [
      "BANDUNG — Gelaran festival musik dan seni independen kembali menyedot perhatian penikmat hiburan dengan menghadirkan panggung kolaborasi lintas genre.",
      "Selain pertunjukan musik akustik dan alternatif, pengunjung juga dapat menikmati pameran ilustrasi digital serta lokakarya produksi audio mandiri.",
      "Penyelenggara menyebut antusiasme komunitas kreatif tahun ini meningkat pesat berkat kurasi karya yang lebih beragam."
    ]
  },
  {
    id: "ola-03",
    category: "Olahraga",
    title: "Tim Bulu Tangkis Muda Indonesia Siap Turun di Turnamen Penutup Tahun",
    excerpt: "Sektor tunggal dan ganda menyiapkan strategi matang menghadapi persaingan ketat wakil Asia dan Eropa.",
    author: "Redaksi Olahraga",
    date: "30 Nov 2026, 15:10 WIB",
    views: 3210,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1000&q=80",
    content: [
      "JAKARTA — Skuad bulu tangkis Indonesia mematangkan persiapan fisik dan taktik menjelang rangkaian turnamen internasional penutup kalender 2026.",
      "Sejumlah atlet muda mendapat kepercayaan turun di partai utama demi menambah jam terbang serta poin peringkat dunia.",
      "Tim pelatih menekankan konsistensi permainan net dan ketahanan reli panjang sebagai kunci menghadapi lawan-lawan unggulan."
    ]
  },
  {
    id: "bol-04",
    category: "Sepak Bola",
    title: "Bursa Transfer Musim Dingin Memanas, Klub Eropa Bidik Gelandang Bertahan",
    excerpt: "Sejumlah klub papan atas mulai memantau pemain tengah potensial untuk memperkuat kedalaman skuad paruh musim.",
    author: "Desk Sepak Bola",
    date: "30 Nov 2026, 16:05 WIB",
    views: 3670,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1000&q=80",
    content: [
      "MADRID — Menjelang dibukanya jendela transfer musim dingin, sejumlah klub top Eropa mulai mengincar gelandang bertahan untuk menjaga keseimbangan lini tengah.",
      "Padatnya jadwal kompetisi domestik dan turnamen antarklub membuat rotasi pemain menjadi prioritas utama bagi para pelatih.",
      "Beberapa nama muda yang tampil konsisten sejak awal musim disebut masuk daftar pantauan tim pemandu bakat."
    ]
  }
];