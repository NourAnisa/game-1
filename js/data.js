// Data Kurikulum PKn SD (Pendidikan Pancasila & Kewarganegaraan Kelas 1-6)
// Lengkap dengan SVG Simbol Pancasila, 5 Pulau Misi, 4 Mini-Game, dan Ensiklopedia

const SILA_SVGS = {
  bintang: `
    <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#111827" stroke="#f59e0b" stroke-width="3"/>
      <polygon points="32,12 37.8,24.4 51.4,26.1 41.4,35.6 44,49 32,42.4 20,49 22.6,35.6 12.6,26.1 26.2,24.4" fill="#fbbf24" stroke="#fef3c7" stroke-width="1.5"/>
    </svg>`,
  rantai: `
    <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#dc2626" stroke="#f59e0b" stroke-width="3"/>
      <circle cx="24" cy="24" r="8" fill="none" stroke="#fde047" stroke-width="4.5"/>
      <rect x="31" y="16" width="16" height="16" rx="3" fill="none" stroke="#fbbf24" stroke-width="4.5"/>
      <circle cx="39" cy="40" r="8" fill="none" stroke="#fde047" stroke-width="4.5"/>
      <rect x="17" y="32" width="16" height="16" rx="3" fill="none" stroke="#fbbf24" stroke-width="4.5"/>
    </svg>`,
  beringin: `
    <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#f8fafc" stroke="#16a34a" stroke-width="3"/>
      <path d="M27 50 L28 33 L36 33 L37 50 Z" fill="#78350f"/>
      <path d="M23 33 L21 44 M41 33 L43 44" stroke="#92400e" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="32" cy="26" rx="19" ry="12" fill="#16a34a"/>
      <circle cx="22" cy="24" r="9" fill="#22c55e"/>
      <circle cx="42" cy="24" r="9" fill="#22c55e"/>
      <circle cx="32" cy="18" r="10" fill="#15803d"/>
    </svg>`,
  banteng: `
    <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#b91c1c" stroke="#fbbf24" stroke-width="3"/>
      <path d="M14 20 C12 12, 20 11, 23 19 L41 19 C44 11, 52 12, 50 20 C48 25, 44 26, 42 26 L44 40 C44 46, 38 50, 32 50 C26 50, 20 46, 20 40 L22 26 C20 26, 16 25, 14 20 Z" fill="#1f2937" stroke="#f8fafc" stroke-width="1.8"/>
      <circle cx="26" cy="31" r="2.2" fill="#ffffff"/>
      <circle cx="38" cy="31" r="2.2" fill="#ffffff"/>
      <ellipse cx="32" cy="42" rx="6" ry="3.8" fill="#4b5563"/>
    </svg>`,
  padikapas: `
    <svg viewBox="0 0 64 64" width="44" height="44" aria-hidden="true">
      <rect x="4" y="4" width="56" height="56" rx="14" fill="#f8fafc" stroke="#eab308" stroke-width="3"/>
      <path d="M22 50 Q18 32 24 14" fill="none" stroke="#ca8a04" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="18" cy="24" rx="4" ry="2.4" transform="rotate(-30 18 24)" fill="#facc15"/>
      <ellipse cx="26" cy="28" rx="4" ry="2.4" transform="rotate(30 26 28)" fill="#facc15"/>
      <ellipse cx="17" cy="34" rx="4" ry="2.4" transform="rotate(-30 17 34)" fill="#facc15"/>
      <ellipse cx="25" cy="38" rx="4" ry="2.4" transform="rotate(30 25 38)" fill="#facc15"/>
      <path d="M42 50 Q46 32 40 16" fill="none" stroke="#16a34a" stroke-width="3" stroke-linecap="round"/>
      <circle cx="40" cy="20" r="5" fill="#e2e8f0" stroke="#16a34a" stroke-width="1.5"/>
      <circle cx="44" cy="31" r="5" fill="#e2e8f0" stroke="#16a34a" stroke-width="1.5"/>
      <circle cx="39" cy="41" r="5" fill="#e2e8f0" stroke="#16a34a" stroke-width="1.5"/>
    </svg>`
};

const SILA_LIST = [
  {
    num: 1,
    key: 'bintang',
    sila: 'Ketuhanan Yang Maha Esa',
    symbol: 'Bintang Emas',
    meaning: 'Bangsa Indonesia percaya dan takwa kepada Tuhan Yang Maha Esa serta saling menghormati kebebasan beragama.',
    example: 'Berdoa sebelum belajar dan menghormati teman yang sedang beribadah.'
  },
  {
    num: 2,
    key: 'rantai',
    sila: 'Kemanusiaan yang Adil dan Beradab',
    symbol: 'Rantai Emas',
    meaning: 'Mata rantai bulat dan persegi yang saling menyatu melambangkan manusia saling menolong dengan adil dan beradab.',
    example: 'Menolong teman yang terjatuh, bersikap sopan, dan tidak mengejek teman.'
  },
  {
    num: 3,
    key: 'beringin',
    sila: 'Persatuan Indonesia',
    symbol: 'Pohon Beringin',
    meaning: 'Pohon besar berakar kuat tempat berteduh seluruh rakyat Indonesia dari berbagai suku dan budaya.',
    example: 'Mengikuti upacara bendera dengan tertib dan menjaga kerukunan saat kerja bakti.'
  },
  {
    num: 4,
    key: 'banteng',
    sila: 'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
    symbol: 'Kepala Banteng',
    meaning: 'Banteng gemar berkumpul, melambangkan budaya musyawarah untuk mencapai mufakat bersama.',
    example: 'Bermusyawarah memilih ketua kelas dan menghargai pendapat teman.'
  },
  {
    num: 5,
    key: 'padikapas',
    sila: 'Keadilan Sosial bagi Seluruh Rakyat Indonesia',
    symbol: 'Padi dan Kapas',
    meaning: 'Padi (pangan) dan kapas (sandang) melambangkan kesejahteraan yang adil bagi semua rakyat.',
    example: 'Membiasakan antre dengan tertib, berbagi secara adil, dan gemar menabung.'
  }
];

const PULAU_PKN = [
  {
    id: 'pulau-garuda',
    name: 'Pulau Bintang & Rantai',
    subtitle: 'Lambang Garuda & 5 Sila Pancasila',
    icon: '🦅',
    colorBg: '#fef2f2',
    colorBorder: '#fca5a5',
    badgeClass: 'badge-red',
    gradeTag: 'Kelas 1–6 SD',
    summaryCards: [
      {
        title: '5 Simbol Perisai Garuda',
        text: '1) Bintang = Ketuhanan, 2) Rantai = Kemanusiaan, 3) Pohon Beringin = Persatuan, 4) Kepala Banteng = Kerakyatan, 5) Padi & Kapas = Keadilan Sosial.'
      },
      {
        title: 'Arti Bulu Garuda (17-8-19-45)',
        text: '17 helai di tiap sayap, 8 helai di ekor, 19 helai di pangkal ekor, dan 45 helai di leher melambangkan Proklamasi 17 Agustus 1945.'
      },
      {
        title: 'Semboyan Bhinneka Tunggal Ika',
        text: 'Tertulis pada pita putih yang dicengkeram Garuda, artinya "Berbeda-beda tetapi tetap satu jua" (dari Kitab Sutasoma karya Mpu Tantular).'
      }
    ],
    questions: [
      {
        icon: '⭐',
        text: 'Sila pertama Pancasila berbunyi "Ketuhanan Yang Maha Esa". Apakah lambang sila pertama pada perisai Garuda?',
        clue: 'Berbentuk cahaya lima sudut berwarna emas di tengah perisai berlatar hitam.',
        answers: [
          { text: 'Bintang Emas', correct: true },
          { text: 'Rantai Emas', correct: false },
          { text: 'Pohon Beringin', correct: false },
          { text: 'Padi dan Kapas', correct: false }
        ],
        explanation: 'Bintang Emas melambangkan cahaya rohani dari Tuhan Yang Maha Esa.'
      },
      {
        icon: '🔗',
        text: 'Pada lambang Rantai Emas (Sila ke-2), mengapa mata rantainya berbentuk bulat dan persegi yang saling berkaitan?',
        clue: 'Melambangkan hubungan sesama manusia yang saling membutuhkan.',
        answers: [
          { text: 'Melambangkan persaudaraan laki-laki dan perempuan yang saling membantu', correct: true },
          { text: 'Hanya sebagai hiasan agar perisai terlihat penuh', correct: false },
          { text: 'Melambangkan jumlah provinsi di Indonesia', correct: false },
          { text: 'Melambangkan alat musik tradisional Nusantara', correct: false }
        ],
        explanation: 'Mata rantai persegi melambangkan laki-laki dan lingkaran melambangkan perempuan yang saling bahu-membahu.'
      },
      {
        icon: '🌳',
        text: 'Pohon Beringin yang rindang dan berakar kuat merupakan simbol Pancasila sila ke berapa?',
        clue: 'Sila yang mengajak kita menjaga kerukunan dan persatuan bangsa.',
        answers: [
          { text: 'Sila ke-1', correct: false },
          { text: 'Sila ke-2', correct: false },
          { text: 'Sila ke-3 (Persatuan Indonesia)', correct: true },
          { text: 'Sila ke-4', correct: false }
        ],
        explanation: 'Pohon Beringin adalah lambang sila ke-3: Persatuan Indonesia.'
      },
      {
        icon: '🐃',
        text: 'Kepala Banteng menjadi lambang sila ke-4 karena banteng merupakan hewan sosial yang suka berkumpul. Hal ini mencerminkan kebiasaan...',
        clue: 'Cara mengambil keputusan bersama di kelas atau masyarakat.',
        answers: [
          { text: 'Bermusyawarah untuk mencapai mufakat', correct: true },
          { text: 'Bekerja sendiri tanpa teman', correct: false },
          { text: 'Berlomba lari setiap pagi', correct: false },
          { text: 'Menyimpan makanan sendiri', correct: false }
        ],
        explanation: 'Sila ke-4 menekankan musyawarah untuk menyelesaikan masalah bersama.'
      },
      {
        icon: '🌾',
        text: 'Padi dan Kapas pada sila ke-5 melambangkan kebutuhan pokok rakyat Indonesia, yaitu...',
        clue: 'Padi untuk makanan pokok dan kapas untuk bahan kain.',
        answers: [
          { text: 'Pangan (makanan) dan Sandang (pakaian)', correct: true },
          { text: 'Kendaraan dan Jalan Raya', correct: false },
          { text: 'Buku dan Pensil', correct: false },
          { text: 'Rumah dan Taman Bermain', correct: false }
        ],
        explanation: 'Padi melambangkan pangan dan kapas melambangkan sandang sebagai simbol keadilan sosial.'
      },
      {
        icon: '🦅',
        text: 'Berapakah jumlah bulu pada masing-masing sayap Burung Garuda Pancasila?',
        clue: 'Menunjukkan tanggal Hari Kemerdekaan Republik Indonesia.',
        answers: [
          { text: '8 helai', correct: false },
          { text: '17 helai', correct: true },
          { text: '19 helai', correct: false },
          { text: '45 helai', correct: false }
        ],
        explanation: 'Masing-masing sayap Garuda memiliki 17 helai bulu, melambangkan tanggal 17 Agustus.'
      }
    ]
  },
  {
    id: 'pulau-sikap',
    name: 'Pulau Beringin Rindang',
    subtitle: 'Penerapan Pancasila di Rumah & Sekolah',
    icon: '🌳',
    colorBg: '#f0fdf4',
    colorBorder: '#86efac',
    badgeClass: 'badge-green',
    gradeTag: 'Kelas 1–5 SD',
    summaryCards: [
      {
        title: 'Pancasila di Rumah',
        text: 'Berdoa bersama keluarga (Sila 1), menyayangi adik dan membantu orang tua (Sila 2), hidup rukun tanpa bertengkar (Sila 3).'
      },
      {
        title: 'Pancasila di Sekolah',
        text: 'Piket kelas bersama (Sila 3), memilih ketua kelas dengan musyawarah atau voting adil (Sila 4), tidak menyontek dan tidak membully (Sila 2 & 5).'
      },
      {
        title: 'Berani Tolak Perundungan',
        text: 'Mengejek, mengucilkan, atau memukul teman bertentangan dengan Sila ke-2. Anak Pancasila selalu ramah dan suka menolong.'
      }
    ],
    questions: [
      {
        icon: '🙏',
        text: 'Sebelum pelajaran dimulai, Siti berdoa sesuai agama Islam dan Made berdoa sesuai agama Hindu dengan tenang. Sikap mereka mengamalkan sila ke...',
        clue: 'Berkaitan dengan ketuhanan dan toleransi antarumat beragama.',
        answers: [
          { text: 'Sila ke-1 (Ketuhanan Yang Maha Esa)', correct: true },
          { text: 'Sila ke-3 (Persatuan Indonesia)', correct: false },
          { text: 'Sila ke-4 (Kerakyatan)', correct: false },
          { text: 'Sila ke-5 (Keadilan Sosial)', correct: false }
        ],
        explanation: 'Menjalankan ibadah dan menghormati teman berbeda agama adalah pengamalan sila ke-1.'
      },
      {
        icon: '🩹',
        text: 'Raka terjatuh saat bermain bola di lapangan sekolah. Tindakan yang sesuai dengan Sila ke-2 adalah...',
        clue: 'Menunjukkan rasa kemanusiaan dan kepedulian.',
        answers: [
          { text: 'Menertawakannya bersama teman lain', correct: false },
          { text: 'Membantunya berdiri dan mengantarnya ke UKS', correct: true },
          { text: 'Pura-pura tidak melihat dan terus bermain', correct: false },
          { text: 'Merekamnya untuk dijadikan lelucon', correct: false }
        ],
        explanation: 'Menolong sesama yang kesusahan merupakan wujud Kemanusiaan yang Adil dan Beradab.'
      },
      {
        icon: '🗳️',
        text: 'Kelas 4 SD mengadakan musyawarah menentukan tujuan karya wisata. Pendapat Dika tidak terpilih oleh suara terbanyak. Sikap Dika yang tepat adalah...',
        clue: 'Kunci utama hasil keputusan musyawarah.',
        answers: [
          { text: 'Marah dan tidak mau ikut karya wisata', correct: false },
          { text: 'Menerima keputusan bersama dengan lapang dada', correct: true },
          { text: 'Memaksa teman mengubah hasil pilihan', correct: false },
          { text: 'Mengganggu persiapan panitia kelas', correct: false }
        ],
        explanation: 'Dalam musyawarah (Sila ke-4), hasil mufakat atau suara terbanyak harus diterima dan dijalankan bersama.'
      },
      {
        icon: '🧹',
        text: 'Seluruh siswa bekerja sama membersihkan kelas agar nyaman saat lomba kebersihan. Kegiatan ini mencerminkan sila ke-3 karena...',
        clue: 'Membuat pekerjaan berat menjadi ringan dan mempererat kebersamaan.',
        answers: [
          { text: 'Menumbuhkan persatuan dan semangat gotong royong', correct: true },
          { text: 'Supaya guru memberi hadiah uang', correct: false },
          { text: 'Agar siswa tidak perlu belajar matematika', correct: false },
          { text: 'Supaya hanya ketua kelas yang bekerja', correct: false }
        ],
        explanation: 'Gotong royong di kelas menumbuhkan rasa persatuan dan kekompakan antar teman.'
      },
      {
        icon: '🧺',
        text: 'Saat antre membeli makanan di kantin sekolah, ada anak yang menyerobot barisan depan. Sikap menyerobot antrean melanggar nilai...',
        clue: 'Berhubungan dengan keadilan dan menghargai hak orang lain.',
        answers: [
          { text: 'Keadilan Sosial (Sila ke-5)', correct: true },
          { text: 'Kecepatan berbelanja', correct: false },
          { text: 'Kebebasan memakai seragam', correct: false },
          { text: 'Lomba lari antar siswa', correct: false }
        ],
        explanation: 'Membudayakan antre adalah contoh keadilan sosial dan menghormati orang yang datang lebih dulu.'
      },
      {
        icon: '🐷',
        text: 'Beni menyisihkan sebagian uang sakunya setiap hari untuk ditabung dan tidak bersikap boros. Sikap hemat Beni sesuai dengan sila...',
        clue: 'Sila yang lambangnya Padi dan Kapas.',
        answers: [
          { text: 'Sila ke-1', correct: false },
          { text: 'Sila ke-3', correct: false },
          { text: 'Sila ke-4', correct: false },
          { text: 'Sila ke-5', correct: true }
        ],
        explanation: 'Hidup hemat, rajin menabung, dan tidak bergaya hidup mewah adalah butir pengamalan sila ke-5.'
      }
    ]
  },
  {
    id: 'pulau-aturan',
    name: 'Pulau Tertib & Adil',
    subtitle: 'Aturan, Norma, Hak & Kewajiban Anak SD',
    icon: '⚖️',
    colorBg: '#eff6ff',
    colorBorder: '#93c5fd',
    badgeClass: 'badge-blue',
    gradeTag: 'Kelas 2–6 SD',
    summaryCards: [
      {
        title: 'Apa itu Hak?',
        text: 'Hak adalah segala sesuatu yang pantas kita terima setelah menjalankan kewajiban, misalnya mendapat kasih sayang, pelajaran dari guru, dan waktu bermain.'
      },
      {
        title: 'Apa itu Kewajiban?',
        text: 'Kewajiban adalah sesuatu yang harus kita lakukan dengan penuh tanggung jawab, seperti belajar rajin, piket kelas, menghormati guru, dan menaati tata tertib.'
      },
      {
        title: 'Norma di Masyarakat',
        text: 'Ada norma kesopanan (menyapa & berkata santun), norma kesusilaan (jujur dari hati nurani), norma agama, dan norma hukum (menaati rambu lalu lintas).'
      }
    ],
    questions: [
      {
        icon: '📚',
        text: 'Manakah di bawah ini yang merupakan KEWAJIBAN seorang siswa di sekolah?',
        clue: 'Sesuatu yang harus dikerjakan siswa dengan tanggung jawab.',
        answers: [
          { text: 'Mendapatkan nilai rapor dari guru', correct: false },
          { text: 'Menaati tata tertib dan memakai seragam rapi', correct: true },
          { text: 'Menggunakan fasilitas perpustakaan yang nyaman', correct: false },
          { text: 'Memperoleh istirahat yang cukup', correct: false }
        ],
        explanation: 'Menaati tata tertib dan berseragam rapi adalah kewajiban siswa; nilai dan fasilitas adalah hak siswa.'
      },
      {
        icon: '🎁',
        text: 'Setelah membantu ibu menyapu halaman rumah, Lani diberi waktu untuk beristirahat dan bermain. Memperoleh waktu bermain dan kasih sayang di rumah termasuk...',
        clue: 'Sesuatu yang berhak diterima oleh setiap anak.',
        answers: [
          { text: 'Hak anak di rumah', correct: true },
          { text: 'Kewajiban anak di sekolah', correct: false },
          { text: 'Pelanggaran tata tertib', correct: false },
          { text: 'Sanksi lalu lintas', correct: false }
        ],
        explanation: 'Mendapat kasih sayang, perlindungan, dan waktu bermain adalah hak anak di rumah.'
      },
      {
        icon: '🚦',
        text: 'Ayah berhenti di belakang garis putih ketika lampu lalu lintas menyala merah. Ayah sedang mematuhi norma...',
        clue: 'Aturan tertulis resmi dari pemerintah dengan sanksi tegas.',
        answers: [
          { text: 'Norma Hukum', correct: true },
          { text: 'Norma Adat Makan', correct: false },
          { text: 'Norma Permainan', correct: false },
          { text: 'Norma Hobi', correct: false }
        ],
        explanation: 'Peraturan lalu lintas di jalan raya merupakan bagian dari Norma Hukum yang wajib ditaati semua warga.'
      },
      {
        icon: '🤝',
        text: 'Berpamitan dan mencium tangan orang tua sebelum berangkat ke sekolah merupakan contoh penerapan norma...',
        clue: 'Berhubungan dengan tata krama pergaulan dan hormat pada yang lebih tua.',
        answers: [
          { text: 'Norma Kesopanan', correct: true },
          { text: 'Norma Olahraga', correct: false },
          { text: 'Norma Perdagangan', correct: false },
          { text: 'Norma Lalu Lintas', correct: false }
        ],
        explanation: 'Tata krama, salam, dan tutur kata halus termasuk dalam Norma Kesopanan.'
      },
      {
        icon: '💡',
        text: 'Agar hak dan kewajiban berjalan seimbang, apa yang sebaiknya kita dahulukan?',
        clue: 'Lakukan tugas dulu, lalu terima hasilnya dengan bangga.',
        answers: [
          { text: 'Menuntut hak sebanyak-banyaknya tanpa kewajiban', correct: false },
          { text: 'Melaksanakan kewajiban terlebih dahulu dengan baik', correct: true },
          { text: 'Menghindari semua aturan di kelas', correct: false },
          { text: 'Menunggu teman lain bekerja baru ikut meminta hak', correct: false }
        ],
        explanation: 'Menjalankan kewajiban dengan sungguh-sungguh membuat kita layak menerima hak secara seimbang.'
      },
      {
        icon: '👛',
        text: 'Nadia menemukan dompet terjatuh di koridor sekolah lalu langsung menyerahkannya ke ruang guru. Sikap jujur Nadia mencerminkan norma...',
        clue: 'Berasal dari suara hati nurani untuk berbuat jujur.',
        answers: [
          { text: 'Norma Kesusilaan', correct: true },
          { text: 'Norma Keramaian', correct: false },
          { text: 'Norma Musik', correct: false },
          { text: 'Norma Lalu Lintas', correct: false }
        ],
        explanation: 'Kejujuran dan dorongan hati nurani untuk mengembalikan barang temuan termasuk Norma Kesusilaan.'
      }
    ]
  },
  {
    id: 'pulau-bhinneka',
    name: 'Pulau Bhinneka Nusantara',
    subtitle: 'Keberagaman Budaya, Suku, Rumah Adat & Tarian',
    icon: '🌺',
    colorBg: '#faf5ff',
    colorBorder: '#d8b4fe',
    badgeClass: 'badge-gold',
    gradeTag: 'Kelas 3–6 SD',
    summaryCards: [
      {
        title: 'Rumah Adat Nusantara',
        text: 'Rumah Gadang (Sumatera Barat), Rumah Joglo (Jawa Tengah/DIY), Rumah Bubungan Tinggi (Kalimantan Selatan), Rumah Honai (Papua).'
      },
      {
        title: 'Tarian & Alat Musik Daerah',
        text: 'Tari Saman (Aceh), Tari Piring (Sumbar), Tari Kecak (Bali), Angklung (Jawa Barat), Sasando (NTT), dan Tifa (Maluku & Papua).'
      },
      {
        title: 'Sikap Terhadap Perbedaan',
        text: 'Tidak membeda-bedakan teman berdasarkan suku atau warna kulit. Keberagaman budaya adalah kekayaan bangsa Indonesia!'
      }
    ],
    questions: [
      {
        icon: '🏠',
        text: 'Rumah adat yang memiliki atap melengkung runcing menyerupai tanduk kerbau bernama Rumah Gadang. Dari provinsi manakah Rumah Gadang berasal?',
        clue: 'Tanah Minangkabau yang juga terkenal dengan masakan Rendang.',
        answers: [
          { text: 'Sumatera Barat', correct: true },
          { text: 'Jawa Timur', correct: false },
          { text: 'Bali', correct: false },
          { text: 'Papua', correct: false }
        ],
        explanation: 'Rumah Gadang adalah rumah adat masyarakat Minangkabau di Provinsi Sumatera Barat.'
      },
      {
        icon: '🎶',
        text: 'Alat musik tradisional dari bambu yang dimainkan dengan cara digoyangkan dan berasal dari Jawa Barat adalah...',
        clue: 'Alat musik ini sudah diakui UNESCO sebagai warisan budaya dunia!',
        answers: [
          { text: 'Angklung', correct: true },
          { text: 'Sasando', correct: false },
          { text: 'Tifa', correct: false },
          { text: 'Kolintang', correct: false }
        ],
        explanation: 'Angklung adalah alat musik bambu khas Sunda, Jawa Barat, yang dimainkan bersama secara harmonis.'
      },
      {
        icon: '💃',
        text: 'Tari Saman yang terkenal dengan gerakan tangan cepat dan kompak berasal dari daerah...',
        clue: 'Provinsi paling barat di Pulau Sumatera, sering dijuluki Serambi Mekkah.',
        answers: [
          { text: 'Aceh', correct: true },
          { text: 'Kalimantan Barat', correct: false },
          { text: 'Sulawesi Selatan', correct: false },
          { text: 'Nusa Tenggara Barat', correct: false }
        ],
        explanation: 'Tari Saman berasal dari Suku Gayo, Provinsi Aceh, dan melambangkan kekompakan.'
      },
      {
        icon: '🏔️',
        text: 'Rumah adat berbentuk bundar dengan atap jerami hangat bernama Honai berasal dari masyarakat pegunungan di...',
        clue: 'Pulau paling timur di Indonesia.',
        answers: [
          { text: 'Papua', correct: true },
          { text: 'Lampung', correct: false },
          { text: 'Banten', correct: false },
          { text: 'Jambi', correct: false }
        ],
        explanation: 'Rumah Honai adalah rumah adat khas Papua yang dirancang untuk menjaga kehangatan di daerah pegunungan.'
      },
      {
        icon: '🤗',
        text: 'Di kelas ada teman baru pindahan dari daerah lain yang logat bicaranya berbeda. Bagaimanakah sikap anak SD yang baik?',
        clue: 'Ingat semboyan Bhinneka Tunggal Ika.',
        answers: [
          { text: 'Menyambutnya dengan ramah dan berteman baik', correct: true },
          { text: 'Menirukan logat bicaranya untuk bahan ejekan', correct: false },
          { text: 'Menjauhinya karena berbeda daerah asal', correct: false },
          { text: 'Melarangnya bermain di kelompok kelas', correct: false }
        ],
        explanation: 'Menghargai teman dari berbagai suku dan daerah merupakan wujud nyata Bhinneka Tunggal Ika.'
      },
      {
        icon: '🪘',
        text: 'Alat musik petik berbentuk setengah lingkaran daun lontar yang berasal dari Pulau Rote, Nusa Tenggara Timur (NTT) adalah...',
        clue: 'Namanya berawalan huruf S.',
        answers: [
          { text: 'Sasando', correct: true },
          { text: 'Gamelan', correct: false },
          { text: 'Rebana', correct: false },
          { text: 'Kendang', correct: false }
        ],
        explanation: 'Sasando adalah alat musik dawai petik khas Pulau Rote, Provinsi Nusa Tenggara Timur.'
      }
    ]
  },
  {
    id: 'pulau-nkri',
    name: 'Pulau Merah Putih',
    subtitle: 'Simbol Negara, Sumpah Pemuda & Cinta Tanah Air',
    icon: '🇮🇩',
    colorBg: '#fffbeb',
    colorBorder: '#fcd34d',
    badgeClass: 'badge-red',
    gradeTag: 'Kelas 4–6 SD',
    summaryCards: [
      {
        title: 'Identitas & Simbol NKRI',
        text: 'Bendera Negara: Sang Merah Putih (merah = berani, putih = suci). Lagu Kebangsaan: Indonesia Raya ciptaan W.R. Supratman. Bahasa Negara: Bahasa Indonesia.'
      },
      {
        title: 'Sumpah Pemuda (28 Oktober 1928)',
        text: 'Ikrar pemuda Indonesia untuk bersatu dalam satu tanah air (Indonesia), satu bangsa (bangsa Indonesia), dan bahasa persatuan (bahasa Indonesia).'
      },
      {
        title: 'Wujud Cinta Tanah Air Anak SD',
        text: 'Rajin belajar untuk membangun negeri, bangga memakai batik dan produk buatan Indonesia, serta menjaga kebersihan lingkungan sekitar.'
      }
    ],
    questions: [
      {
        icon: '🎵',
        text: 'Siapakah tokoh pahlawan yang menciptakan lagu kebangsaan "Indonesia Raya"?',
        clue: 'Nama depannya Wage Rudolf.',
        answers: [
          { text: 'Wage Rudolf Supratman', correct: true },
          { text: 'Ki Hajar Dewantara', correct: false },
          { text: 'Ismail Marzuki', correct: false },
          { text: 'Ibu Sud', correct: false }
        ],
        explanation: 'W.R. Supratman menciptakan lagu Indonesia Raya dan pertama kali memperdengarkannya saat Kongres Pemuda II tahun 1928.'
      },
      {
        icon: '🚩',
        text: 'Pada bendera Sang Saka Merah Putih, apakah arti warna Merah dan warna Putih?',
        clue: 'Sifat luhur yang harus dimiliki pejuang dan pelajar.',
        answers: [
          { text: 'Merah berarti berani, Putih berarti suci', correct: true },
          { text: 'Merah berarti marah, Putih berarti dingin', correct: false },
          { text: 'Merah berarti panas, Putih berarti salju', correct: false },
          { text: 'Merah berarti api, Putih berarti awan', correct: false }
        ],
        explanation: 'Warna merah melambangkan keberanian membela kebenaran, sedangkan putih melambangkan kesucian hati.'
      },
      {
        icon: '📅',
        text: 'Setiap tanggal berapakah bangsa Indonesia memperingati Hari Sumpah Pemuda?',
        clue: 'Terjadi pada bulan kesepuluh tahun 1928.',
        answers: [
          { text: '17 Agustus', correct: false },
          { text: '28 Oktober', correct: true },
          { text: '10 November', correct: false },
          { text: '1 Juni', correct: false }
        ],
        explanation: 'Hari Sumpah Pemuda diperingati setiap tanggal 28 Oktober (peristiwa tahun 1928).'
      },
      {
        icon: '👕',
        text: 'Salah satu wujud cinta tanah air bagi siswa SD dalam kehidupan sehari-hari adalah...',
        clue: 'Mendukung karya anak bangsa dan tradisi Indonesia.',
        answers: [
          { text: 'Bangga memakai baju batik dan produk buatan Indonesia', correct: true },
          { text: 'Membuang sampah di selokan sekolah', correct: false },
          { text: 'Malu menggunakan bahasa Indonesia yang baik', correct: false },
          { text: 'Malas mengikuti upacara hari Senin', correct: false }
        ],
        explanation: 'Mencintai produk dalam negeri seperti batik dan belajar sungguh-sungguh adalah wujud cinta tanah air.'
      },
      {
        icon: '🏛️',
        text: 'Apakah nama dasar negara sekaligus ideologi bangsa Indonesia yang memiliki lima sila?',
        clue: '"Panca" berarti lima, "Sila" berarti dasar atau asas.',
        answers: [
          { text: 'Pancasila', correct: true },
          { text: 'Sumpah Pemuda', correct: false },
          { text: 'Proklamasi', correct: false },
          { text: 'Sapta Marga', correct: false }
        ],
        explanation: 'Pancasila adalah dasar negara Republik Indonesia yang ditetapkan pada 18 Agustus 1945.'
      },
      {
        icon: '🕊️',
        text: 'Ketika lagu Indonesia Raya dinyanyikan dan bendera Merah Putih dikibarkan saat upacara, sikap tubuh yang benar adalah...',
        clue: 'Menunjukkan rasa hormat setinggi-tingginya kepada bendera negara.',
        answers: [
          { text: 'Berdiri tegak sempurna dan memberi hormat dengan khidmat', correct: true },
          { text: 'Mengobrol santai dengan teman di barisan belakang', correct: false },
          { text: 'Duduk bersila sambil makan camilan', correct: false },
          { text: 'Berjalan-jalan mengelilingi lapangan', correct: false }
        ],
        explanation: 'Berdiri tegak dan khidmat saat pengibaran bendera menunjukkan rasa hormat dan cinta tanah air.'
      }
    ]
  }
];

// Mini-Game 1: Pasangkan Simbol & Sila
const MATCH_SILAS = SILA_LIST.map((s) => ({
  id: s.num,
  key: s.key,
  symbol: s.symbol,
  sila: s.sila,
  svg: SILA_SVGS[s.key]
}));

// Mini-Game 2: Pilah Hak vs Kewajiban Anak SD
const HAK_KEWAJIBAN_CARDS = [
  {
    icon: '📖',
    text: 'Mendapatkan pelajaran dan bimbingan yang jelas dari guru di kelas',
    type: 'hak',
    reason: 'Setiap anak berhak memperoleh pendidikan dan ilmu pengetahuan di sekolah.'
  },
  {
    icon: '🧹',
    text: 'Melaksanakan piket menyapu dan merapikan kelas sesuai jadwal regu',
    type: 'kewajiban',
    reason: 'Menjaga kebersihan ruang kelas bersama adalah kewajiban setiap siswa.'
  },
  {
    icon: '❤️',
    text: 'Memperoleh kasih sayang, perlindungan, dan makanan bergizi di rumah',
    type: 'hak',
    reason: 'Kasih sayang dan pemenuhan kebutuhan dasar merupakan hak anak dari orang tua.'
  },
  {
    icon: '🙇',
    text: 'Menghormati orang tua, guru, serta bertutur kata santun',
    type: 'kewajiban',
    reason: 'Bersikap hormat dan santun kepada orang tua dan guru adalah kewajiban anak.'
  },
  {
    icon: '⚽',
    text: 'Bermain bersama teman dengan gembira saat jam istirahat sekolah',
    type: 'hak',
    reason: 'Anak memiliki hak untuk beristirahat dan bermain di waktu luang.'
  },
  {
    icon: '📝',
    text: 'Mengerjakan pekerjaan rumah (PR) dengan jujur dan tepat waktu',
    type: 'kewajiban',
    reason: 'Belajar rajin dan menyelesaikan tugas sekolah adalah kewajiban siswa.'
  },
  {
    icon: '🗣️',
    text: 'Menyampaikan usul atau pendapat dengan sopan saat diskusi kelompok',
    type: 'hak',
    reason: 'Setiap anak berhak didengar pendapatnya dalam musyawarah kelas.'
  },
  {
    icon: '🚦',
    text: 'Mematuhi tata tertib sekolah dan rambu lalu lintas saat menyeberang',
    type: 'kewajiban',
    reason: 'Menaati aturan demi keselamatan dan ketertiban bersama adalah kewajiban kita.'
  }
];

// Mini-Game 3: Detektif Sikap Pancasila
const SIKAP_CARDS = [
  {
    icon: '🤝',
    scene: 'Edo meminjamkan pensil cadangannya kepada Budi yang pensilnya patah saat ulangan.',
    good: true,
    sila: 'Sila ke-2 (Kemanusiaan yang Adil dan Beradab)',
    reason: 'Membantu teman yang kesulitan menunjukkan kepedulian dan sikap manusiawi.'
  },
  {
    icon: '🚮',
    scene: 'Selesai jajan di taman sekolah, Doni melempar bungkus plastik ke selokan agar cepat.',
    good: false,
    sila: 'Melanggar Kewajiban Menjaga Lingkungan & Sila ke-5',
    reason: 'Membuang sampah sembarangan merusak lingkungan bersama dan menyusahkan petugas kebersihan.'
  },
  {
    icon: '🗳️',
    scene: 'Seluruh siswa kelas 5 berdiskusi dan memilih ketua kelas secara adil tanpa memaksa teman.',
    good: true,
    sila: 'Sila ke-4 (Kerakyatan / Musyawarah)',
    reason: 'Keputusan yang diambil melalui musyawarah menghargai suara setiap anggota kelas.'
  },
  {
    icon: '😤',
    scene: 'Tino mengejek nama orang tua temannya hingga temannya menangis di pojok kelas.',
    good: false,
    sila: 'Melanggar Sila ke-2 & Sila ke-3',
    reason: 'Perundungan (bullying) menyakiti hati teman dan merusak kerukunan di sekolah.'
  },
  {
    icon: '🕌',
    scene: 'Lukas menjaga ketenangan saat melintas di depan musala sekolah yang sedang dipakai salat berjamaah.',
    good: true,
    sila: 'Sila ke-1 (Ketuhanan Yang Maha Esa)',
    reason: 'Menghormati teman yang sedang beribadah menjaga toleransi antarumat beragama.'
  },
  {
    icon: '🚶',
    scene: 'Siswa kelas 3 mengantre rapi saat mengambil makan siang bergizi di aula sekolah.',
    good: true,
    sila: 'Sila ke-5 (Keadilan Sosial)',
    reason: 'Budaya antre mencerminkan disiplin, tertib, dan adil terhadap hak orang lain.'
  },
  {
    icon: '🖍️',
    scene: 'Rina mencoret-coret meja kelas yang masih bersih karena merasa tidak ada guru yang melihat.',
    good: false,
    sila: 'Melanggar Kewajiban & Sila ke-5',
    reason: 'Merusak fasilitas umum sekolah merugikan semua siswa yang akan memakainya.'
  },
  {
    icon: '🇮🇩',
    scene: 'Anak-anak dari berbagai suku di kelas bekerja sama menampilkan tarian Nusantara pada pentas seni.',
    good: true,
    sila: 'Sila ke-3 (Persatuan Indonesia)',
    reason: 'Merayakan keberagaman budaya mempererat persatuan dalam semangat Bhinneka Tunggal Ika.'
  }
];

// Mini-Game 4: Susun Urutan Teks Penting PKn
const SEQUENCE_PUZZLES = [
  {
    id: 'pancasila',
    title: 'Susun Urutan 5 Sila Pancasila',
    instruction: 'Klik sila-sila di bawah ini secara berurutan mulai dari Sila ke-1 hingga Sila ke-5!',
    items: [
      'Ketuhanan Yang Maha Esa',
      'Kemanusiaan yang Adil dan Beradab',
      'Persatuan Indonesia',
      'Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan',
      'Keadilan Sosial bagi Seluruh Rakyat Indonesia'
    ]
  },
  {
    id: 'sumpah-pemuda',
    title: 'Susun Urutan Ikrar Sumpah Pemuda (28 Oktober 1928)',
    instruction: 'Susun 3 butir Sumpah Pemuda secara berurutan dari butir pertama hingga ketiga!',
    items: [
      'Kami putra dan putri Indonesia, mengaku bertumpah darah yang satu, tanah air Indonesia.',
      'Kami putra dan putri Indonesia, mengaku berbangsa yang satu, bangsa Indonesia.',
      'Kami putra dan putri Indonesia, menjunjung bahasa persatuan, bahasa Indonesia.'
    ]
  }
];

// Data Tambahan Ensiklopedia Mini
const ENCYCLOPEDIA_DATA = {
  garudaFacts: [
    { badge: '17 Helai', title: 'Bulu Masing-Masing Sayap', desc: 'Melambangkan tanggal 17 Proklamasi Kemerdekaan RI.' },
    { badge: '8 Helai', title: 'Bulu Ekor Garuda', desc: 'Melambangkan bulan ke-8 (Agustus).' },
    { badge: '19 Helai', title: 'Bulu Pangkal Ekor', desc: 'Melambangkan dua angka awal tahun 1945.' },
    { badge: '45 Helai', title: 'Bulu Leher Garuda', desc: 'Melambangkan dua angka akhir tahun 1945.' },
    { badge: 'Bhinneka Tunggal Ika', title: 'Semboyan pada Pita Putih', desc: 'Berbeda-beda tetapi tetap satu jua (Kitab Sutasoma, Mpu Tantular).' },
    { badge: 'Menoleh ke Kanan', title: 'Kepala Burung Garuda', desc: 'Melambangkan kebajikan, kebenaran, dan kebaikan.' }
  ],
  hakKewajibanSummary: [
    {
      place: 'Di Rumah',
      hak: 'Mendapat kasih sayang, perlindungan, makanan bergizi, dan waktu bermain.',
      kewajiban: 'Menghormati orang tua, merapikan tempat tidur, membantu pekerjaan ringan, dan belajar.'
    },
    {
      place: 'Di Sekolah',
      hak: 'Mendapat pengajaran, nilai, bertanya kepada guru, dan memakai fasilitas sekolah.',
      kewajiban: 'Menaati tata tertib, melaksanakan piket, upacara bendera, dan menghormati guru serta teman.'
    },
    {
      place: 'Di Masyarakat',
      hak: 'Bermain di taman yang aman, mendapat lingkungan bersih, dan diperlakukan adil.',
      kewajiban: 'Menjaga kebersihan lingkungan, antre tertib, sopan kepada tetangga, dan taat rambu jalan.'
    }
  ],
  budayaNusantara: [
    { region: 'Aceh', icon: '💃', items: 'Tari Saman, Rumah Krong Bade, Rencong' },
    { region: 'Sumatera Barat', icon: '🏠', items: 'Rumah Gadang, Tari Piring, Masakan Rendang' },
    { region: 'Jawa Barat', icon: '🎶', items: 'Alat Musik Angklung, Tari Jaipong, Rumah Kasepuhan' },
    { region: 'Jawa Tengah & DIY', icon: '🏛️', items: 'Rumah Joglo, Gamelan, Batik, Tari Serimpi' },
    { region: 'Kalimantan Selatan', icon: '🛶', items: 'Rumah Bubungan Tinggi, Tari Baksa Kembang, Pasar Terapung' },
    { region: 'Bali', icon: '🎭', items: 'Tari Kecak, Tari Pendet, Gapura Candi Bentar' },
    { region: 'Nusa Tenggara Timur', icon: '🎸', items: 'Alat Musik Sasando, Kain Tenun Ikat, Komodo' },
    { region: 'Papua', icon: '🏔️', items: 'Rumah Honai, Alat Musik Tifa, Makanan Papeda' }
  ]
};
