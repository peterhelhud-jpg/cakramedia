// ============================================================
// FILE: berita/berita-baru.js
// Khusus penambahan berita baru CakraMedia (sinkron dengan app.js)
// ============================================================

const BERITA_BARU_VERSION = "v4";

const BERITA_BARU = [
  {
    id: "nas-malang-01",
    title: "Tragedi Perundungan Siswi SMA di Malang Picu Sorotan Nasional dan Aksi Massa",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 4820,
    isHeadline: true,
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Kasus dugaan perundungan dan pengeroyokan yang menewaskan siswi SMA di Kota Malang memicu perhatian luas masyarakat, lembaga perlindungan anak, serta aparat keamanan.",
    content: [
      "Kasus dugaan perundungan dan kekerasan antarpelajar yang merenggut nyawa seorang siswi SMA berusia 17 tahun di Kota Malang, Jawa Timur, menjadi sorotan nasional setelah viral di media sosial.",
      "Peristiwa yang terjadi pada Rabu (25/11/2026) malam di kawasan Kedungkandang tersebut berujung pada penetapan empat remaja sebagai anak berhadapan dengan hukum serta memicu gelombang reaksi di lapangan.",
      "Berbagai pihak, mulai dari jajaran kepolisian, lembaga pemerhati pendidikan, hingga tokoh masyarakat, menyerukan penegakan hukum yang tegas sekaligus penguatan pengawasan terhadap anak dan remaja.",
      "Aparat keamanan juga mengimbau warga agar tetap tenang, menyerahkan sepenuhnya proses hukum kepada pihak berwenang, dan tidak melakukan tindakan anarkis yang justru menimbulkan kerugian baru."
    ]
  },
  {
    id: "nas-malang-02",
    title: "Organisasi Dokter Jiwa Ingatkan Dampak Psikologis dan Bahaya Kekerasan Balasan",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 3190,
    isHeadline: false,
    image: "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1000",
    excerpt: "Kalangan tenaga kesehatan jiwa menekankan pentingnya pemulihan trauma keluarga korban sekaligus mencegah kemarahan publik berubah menjadi aksi kekerasan baru.",
    content: [
      "Respons atas kasus perundungan maut di Malang turut datang dari kalangan kesehatan jiwa yang menyoroti luka psikologis mendalam bagi keluarga korban maupun lingkungan sekitar.",
      "Tenaga ahli mengingatkan bahwa kekerasan terhadap anak dan remaja tidak dapat dianggap sekadar konflik biasa, sementara aksi balasan atau intimidasi massa juga berpotensi menciptakan trauma lanjutan.",
      "Pendampingan psikologis dinilai perlu diberikan secara berkelanjutan agar keluarga korban memperoleh dukungan emosional yang memadai di tengah sorotan publik.",
      "Upaya pencegahan di tingkat keluarga dan sekolah didorong agar fokus pada komunikasi terbuka, empati, serta deteksi dini perubahan perilaku anak."
    ]
  },
  {
    id: "nas-malang-03",
    title: "Sekolah dan Kalangan Akademisi Dorong Penguatan Pendidikan Anti-Bullying",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 2740,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Viralnya kasus perundungan di Malang mendorong lembaga pendidikan dan akademisi memperkuat program pencegahan kekerasan di lingkungan sekolah.",
    content: [
      "Dampak viralnya kasus perundungan di Malang merembet ke berbagai daerah, mendorong sekolah dan kalangan akademisi memperketat upaya pencegahan perundungan di lingkungan belajar.",
      "Sejumlah pendidik mengusulkan gerakan bersama yang melibatkan sekolah, keluarga, dan komunitas setempat untuk menanamkan nilai saling menghormati sejak dini.",
      "Evaluasi tata tertib serta ruang pengaduan yang aman bagi siswa dinilai penting agar potensi perundungan dapat ditangani sebelum berkembang menjadi tindak kekerasan fisik.",
      "Orang tua dan guru diharapkan berjalan beriringan dalam membimbing remaja mengelola emosi dan menyelesaikan konflik secara damai."
    ]
  },
  {
    id: "nas-04",
    title: "Kemendikdasmen Perkuat Pemantauan Sekolah Aman dan Ramah Anak",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 2410,
    isHeadline: false,
    image: "https://images.pexels.com/photos/256490/pexels-photo-256490.jpeg?auto=compress&cs=tinysrgb&w=1000",
    excerpt: "Pengawasan satuan pendidikan diperketat guna memastikan setiap peserta didik mendapatkan ruang belajar yang aman dari intimidasi dan kekerasan.",
    content: [
      "Upaya menciptakan lingkungan belajar yang aman menjadi agenda prioritas di berbagai daerah menyusul meningkatnya perhatian publik terhadap kasus kekerasan di kalangan pelajar.",
      "Dinas pendidikan daerah bersama pihak sekolah diminta memperkuat pembinaan karakter siswa serta mengaktifkan mekanisme pencegahan dini di tingkat satuan pendidikan.",
      "Pelatihan bagi guru dan tenaga kependidikan dalam mengenali tanda-tanda perundungan menjadi salah satu langkah yang terus didorong.",
      "Dengan kolaborasi aktif antara sekolah, komite, dan orang tua, lingkungan pendidikan diharapkan benar-benar menjadi ruang tumbuh yang aman bagi generasi muda."
    ]
  },
  {
    id: "nas-05",
    title: "Pemerintah Daerah Percepat Perbaikan Jalan Penghubung Antar-Kecamatan",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 1980,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Perbaikan infrastruktur jalan ditargetkan memperlancar mobilitas warga dan distribusi hasil usaha masyarakat antarwilayah.",
    content: [
      "Sejumlah ruas jalan penghubung antarkecamatan mulai menjalani perbaikan bertahap guna meningkatkan keselamatan dan kelancaran arus lalu lintas harian.",
      "Kondisi jalan yang sebelumnya berlubang kerap memperlambat perjalanan pekerja, pelajar, serta angkutan barang milik pelaku usaha kecil.",
      "Pekerjaan pengaspalan dan perataan badan jalan diprioritaskan pada titik-titik dengan tingkat kepadatan kendaraan yang tinggi.",
      "Warga menyambut baik perbaikan ini dan berharap kualitas pengerjaan tetap terjaga agar jalan dapat bertahan lama."
    ]
  },
  {
    id: "nas-06",
    title: "Kesiapsiagaan Bencana Hidrometeorologi Ditingkatkan Jelang Puncak Musim Hujan",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 2150,
    isHeadline: false,
    image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=1000",
    excerpt: "Daerah rawan genangan dan longsor diminta mengecek drainase, pompa air, serta jalur evakuasi menghadapi curah hujan tinggi.",
    content: [
      "Menghadapi potensi hujan lebat disertai angin kencang, pemerintah daerah dan relawan kebencanaan meningkatkan kesiapsiagaan di wilayah rawan banjir dan longsor.",
      "Pembersihan saluran air, pemeriksaan pintu air, serta penyiapan posko darurat menjadi langkah awal yang dilakukan bersama warga.",
      "Masyarakat diimbau memantau informasi cuaca resmi dan mengamankan dokumen penting serta instalasi listrik saat hujan deras mengguyur.",
      "Koordinasi lintas instansi terus diperkuat agar respons tanggap darurat dapat berjalan cepat jika terjadi kondisi darurat."
    ]
  },
  {
    id: "nas-07",
    title: "Pelaku UMKM Didorong Perluas Pemasaran Digital Menjelang Akhir Tahun",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 1875,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Pelatihan foto produk, pengemasan, dan pengelolaan pesanan daring membantu pelaku usaha lokal menjangkau pembeli lebih luas.",
    content: [
      "Momentum akhir tahun dimanfaatkan berbagai komunitas dan pendamping usaha untuk mendorong pelaku UMKM memperluas penjualan melalui kanal digital.",
      "Selain membuka toko daring, pelaku usaha dibekali keterampilan menyajikan informasi produk yang jelas, menjaga stok, serta mengatur pengiriman tepat waktu.",
      "Kualitas kemasan dan konsistensi rasa maupun bahan baku disebut menjadi kunci agar pembeli baru kembali berbelanja.",
      "Pemanfaatan platform digital diharapkan membantu usaha skala kecil bertahan dan tumbuh lebih mandiri."
    ]
  },
  {
    id: "nas-08",
    title: "Layanan Kesehatan Primer Fokuskan Edukasi Gizi dan Pencegahan Penyakit Musiman",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 1640,
    isHeadline: false,
    image: "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=1000",
    excerpt: "Puskesmas dan kader kesehatan menggalakkan pola makan bergizi, kebersihan lingkungan, serta pemeriksaan rutin bagi keluarga.",
    content: [
      "Fasilitas layanan kesehatan tingkat pertama mengintensifkan edukasi kesehatan keluarga terkait pemenuhan gizi seimbang dan pencegahan penyakit musiman.",
      "Perubahan cuaca yang tidak menentu sering memicu gangguan pernapasan, flu, hingga demam pada anak-anak maupun kelompok rentan.",
      "Warga diajak membiasakan cuci tangan pakai sabun, menjaga kebersihan rumah, serta segera memeriksakan diri bila gejala memburuk.",
      "Langkah pencegahan sejak dini dinilai jauh lebih efektif dalam menjaga produktivitas dan kesehatan keluarga sehari-hari."
    ]
  },
  {
    id: "nas-09",
    title: "Transportasi Publik Perkotaan Terus Benahi Ketepatan Waktu dan Kenyamanan",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 1790,
    isHeadline: false,
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1000&q=80",
    excerpt: "Pengelola angkutan umum berupaya meningkatkan jadwal keberangkatan, kebersihan armada, dan kemudahan pembayaran nontunai.",
    content: [
      "Upaya menarik minat masyarakat beralih ke transportasi publik terus dilakukan melalui perbaikan jadwal layanan dan perawatan armada.",
      "Ketepatan waktu kedatangan serta kenyamanan di dalam kendaraan menjadi faktor utama yang diperhatikan pengguna komuter.",
      "Penerapan sistem pembayaran nontunai dan informasi rute yang jelas juga membantu penumpang merencanakan perjalanan dengan lebih praktis.",
      "Peningkatan layanan transportasi publik diharapkan dapat menekan kepadatan lalu lintas di jam-jam sibuk."
    ]
  },
  {
    id: "nas-10",
    title: "Gerakan Literasi Digital Ajak Masyarakat Lebih Teliti Saring Informasi Viral",
    category: "Nasional",
    author: "Redaksi CakraMedia",
    date: "30 November 2026",
    views: 2090,
    isHeadline: false,
    image: "https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=1000",
    excerpt: "Maraknya informasi cepat di media sosial mendorong pentingnya verifikasi fakta sebelum membagikan kabar kepada orang lain.",
    content: [
      "Arus informasi yang bergerak sangat cepat di media sosial menuntut masyarakat untuk lebih cermat memeriksa kebenaran setiap kabar sebelum ikut menyebarkannya.",
      "Konten yang memancing emosi kuat—seperti kemarahan atau kecemasan—sering kali cepat menyebar tanpa disertai konteks peristiwa yang utuh.",
      "Pembiasaan membaca isi berita secara menyeluruh dan merujuk pada sumber tepercaya membantu mencegah kesalahpahaman di tengah masyarakat.",
      "Literasi digital yang kuat menjadi benteng penting agar ruang informasi publik tetap sehat dan akurat."
    ]
  }
];
