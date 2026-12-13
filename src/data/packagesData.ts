export interface ItineraryDay {
  day: string;
  title: string;
  bullets: string[];
  image: string;
}

export interface TravelPackage {
  slug: string;
  title: string;
  location: string;
  duration: string;
  homeDuration: string;
  packagesCardDuration: string;
  price: string;
  quota: string;
  schedule: string;
  coverImage: string;
  heroImage: string;
  shortDescription: string;
  description: string;
  includes: string[];
  excludes: string[];
  itinerary: ItineraryDay[];
  gallery: string[];
  featured: boolean;
}

export const PACKAGES: TravelPackage[] = [
  {
    slug: 'amazon-rainforest-expedition',
    title: 'Ekspedisi Hutan Hujan Amazon',
    location: 'Amazon, Brasil',
    duration: '7 hari, 6 malam',
    homeDuration: '7 hari, 6 malam',
    packagesCardDuration: '7 hari, 6 malam',
    price: '799',
    quota: '10 Peserta',
    schedule: '18 Oktober 2024 hingga 24 Oktober 2024',
    coverImage: '/xplore-assets/671068ed4c0245409e1e5c3c_Trip_09_Cover.webp',
    heroImage: '/xplore-assets/6710691e6757aea0fab5caaa_Trip_09_full.avif',
    shortDescription:
      'Temukan kekayaan hayati luar biasa, jelajahi jalur rimba, dan selami budaya masyarakat adat Amazon dalam perjalanan sekali seumur hidup ini.',
    description:
      'Ekspedisi ini menghadirkan kesempatan langka untuk menjelajahi belantara hutan hujan Amazon yang lebat dan alami, tempat petualangan dan keindahan alam berpadu sempurna. Mulai dari menyusuri sungai berkelok dengan perahu hingga trekking menembus hutan tropis, Anda akan menyaksikan satwa eksotis, flora memukau, serta mengenal budaya masyarakat adat yang telah bertahan berabad-abad. Rasakan suara dan pesona ekosistem megah ini sembari menjumpai monyet, tukan, kaiman, dan beragam spesies unik di habitat aslinya.',
    includes: [
      'Akomodasi di eco-lodge di jantung hutan hujan Amazon',
      'Seluruh makan harian (sarapan, makan siang, dan makan malam) dengan kuliner lokal',
      'Kunjungan komunitas adat dan pengalaman budaya autentik',
      'Safari Satwa Liar & Petualangan Memancing',
      'Jembatan Kanopi & Zipline di puncak pepohonan',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, camilan tambahan, dll.)',
      'Minuman beralkohol serta tip untuk pemandu dan staf penginapan',
      'Ekskursi opsional di luar jadwal perjalanan (misalnya tur perahu tambahan)',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan di Iquitos & Transfer ke Penginapan Hutan',
        bullets: [
          'Tiba di Iquitos, Peru, lalu menuju eco-lodge yang tersembunyi di pedalaman hutan',
          'Menikmati makan siang penyambutan serta pengarahan petualangan selama sepekan',
          'Berjalan santai bersama pemandu untuk mengenal ekosistem hutan sekitar',
          'Makan malam di penginapan dilanjutkan menyusuri sungai malam hari untuk melihat kaiman',
        ],
        image: '/xplore-assets/6710730a6761bcf051cf9345_Trip_9_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Eksplorasi Sungai & Trekking Rimba',
        bullets: [
          'Ekspedisi perahu pagi menyusuri aliran Sungai Amazon',
          'Mengenal tanaman obat tradisional dan mengamati satwa liar seperti monyet serta kukang',
          'Malam santai di penginapan dengan opsi trekking malam mengamati satwa nokturnal',
        ],
        image: '/xplore-assets/6710730ff9a2728043c39991_Trip_9_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Mendayung Kano & Kunjungan Komunitas Adat',
        bullets: [
          'Menjelajahi anak-anak sungai Amazon yang tenang dengan kano',
          'Berkunjung ke komunitas adat untuk mengenal tradisi dan kerajinan lokal',
          'Kembali ke penginapan untuk malam budaya dengan musik dan cerita di sekitar api unggun',
        ],
        image: '/xplore-assets/671073191bfbb88a062dcae4_Trip_9_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Safari Satwa Liar & Petualangan Memancing',
        bullets: [
          'Safari satwa di tepian sungai untuk melihat kapibara, jaguar (bila beruntung), dan aneka burung eksotis',
          'Pengalaman seru memancing ikan piranha',
          'Bersantai menikmati suasana malam hutan di penginapan',
        ],
        image: '/xplore-assets/6710731ee170f6e2e7005828_Trip_9_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Jembatan Kanopi & Zipline',
        bullets: [
          'Menikmati panorama dari ketinggian tajuk pohon lewat jembatan kanopi',
          'Memacu adrenalin meluncur dengan zipline melintasi hutan lebat',
          'Waktu bebas di sore hari untuk bersantai di tepi sungai atau menjelajah jalur sekitar',
        ],
        image: '/xplore-assets/671073253917e789899f5d66_Trip_9_-_5.webp',
      },
      {
        day: 'HARI 06',
        title: 'Pengamatan Burung & Pelayaran Matahari Terbenam',
        bullets: [
          'Pengamatan burung pagi hari di kawasan laguna tenang Amazon',
          'Makan siang hangat bersama pemandu dan sesi berbagi cerita konservasi hutan',
          'Pelayaran santai menikmati matahari terbenam di atas perairan Amazon',
          'Makan malam perpisahan khas Amerika Selatan di eco-lodge',
        ],
        image: '/xplore-assets/671073253917e789899f5d66_Trip_9_-_5.webp',
      },
      {
        day: 'HARI 07',
        title: 'Sarapan Pagi & Kepulangan ke Iquitos',
        bullets: [
          'Sarapan santai sambil menikmati suara pagi hutan hujan',
          'Persiapan check-out dan perjalanan perahu kembali menuju pelabuhan',
          'Transfer ke bandara Iquitos untuk penerbangan pulang Anda',
        ],
        image: '/xplore-assets/6710730a6761bcf051cf9345_Trip_9_-_1.webp',
      },
    ],
    gallery: [
      '/xplore-assets/67107a89ffdf06921d85c8c7_Gallery_Trip_9_01.avif',
      '/xplore-assets/67107a8d221276cdb78bbd52_Gallery_Trip_9_02.avif',
      '/xplore-assets/67107a954c0245409e2c005f_Gallery_Trip_9_03.avif',
    ],
    featured: true,
  },
  {
    slug: 'roma-city-adventure',
    title: 'Petualangan Kota Roma',
    location: 'Roma, Italia',
    duration: '5 hari, 4 malam',
    homeDuration: '5 hari, 4 malam',
    packagesCardDuration: '5 hari, 4 malam',
    price: '799',
    quota: '10 Peserta',
    schedule: '19 Oktober 2024 hingga 23 Oktober 2024',
    coverImage: '/xplore-assets/6710666d6757aea0fab3e666_Trip_08_Cover.webp',
    heroImage: '/xplore-assets/671066910871d23fb3058575_Trip_08_ull.avif',
    shortDescription:
      'Ikuti Petualangan Kota Roma 5 hari untuk menelusuri sejarah dan budaya megah Roma. Temukan reruntuhan kuno, landmark ikonik, dan suasana lokal yang hidup di Kota Abadi.',
    description:
      'Selami jantung Italia bersama Petualangan Kota Roma 5 hari kami, tempat sejarah, seni, dan budaya berpadu di salah satu kota paling ikonik di dunia. Susuri jalanan kuno Roma sambil mengunjungi landmark abadi mulai dari Colosseum hingga Forum Romawi. Perjalanan terkurasi ini akan membawa Anda menikmati mahakarya Renaisans, kekayaan Vatikan, hingga kuliner autentik Italia di trattoria hangat, melempar koin di Air Mancur Trevi, dan menyusuri Museum Vatikan.',
    includes: [
      'Akomodasi hotel strategis di pusat Kota Roma',
      'Sarapan harian serta makan siang atau makan malam pilihan',
      'Tur berpemandu ke landmark utama Roma termasuk Colosseum dan Vatikan',
      'Perjalanan harian ke Tivoli',
      'Waktu eksplorasi bebas dan layanan antar bandara',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, makanan tambahan, dll.)',
      'Tiket penerbangan internasional dan biaya visa',
      'Ekskursi atau aktivitas opsional di luar jadwal',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan & Menjelajahi Roma Kuno',
        bullets: [
          'Tiba di Roma dan transfer menuju hotel pilihan Anda',
          'Tur sore berpemandu di Colosseum dilanjutkan kunjungan ke Forum Romawi',
          'Waktu bebas di malam hari untuk menjelajah jalanan Roma dan menikmati makan malam Italia',
        ],
        image: '/xplore-assets/6710709b83172b41695a16a7_Trip_8_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Kota Vatikan & Seni Renaisans',
        bullets: [
          'Kunjungan pagi ke Kota Vatikan dan tur berpemandu Basilika Santo Petrus',
          'Menjelajahi Castel Sant’Angelo atau bersantai di kafe sekitar',
          'Waktu luang di malam hari menyusuri kawasan Trastevere yang menawan',
        ],
        image: '/xplore-assets/671070a11bfbb88a062be924_Trip_8_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Roma Bergaya Barok & Jelajah Piazza',
        bullets: [
          'Mengagumi arsitektur Barok memukau di Piazza Navona dan Pantheon',
          'Sore bebas mengunjungi Villa Borghese atau mencicipi gelato di Spanish Steps',
          'Opsi tur malam menikmati kilau cahaya landmark bersejarah Roma',
        ],
        image: '/xplore-assets/671070a84faa84026fde4c0a_Trip_8_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Perjalanan Sehari ke Tivoli',
        bullets: [
          'Keluar sejenak dari keramaian kota menuju Tivoli yang asri',
          'Mengunjungi Villa d’Este, situs Warisan Dunia UNESCO dengan taman air mancurnya yang indah',
          'Kembali ke Roma pada malam hari untuk makan malam santai di dekat hotel',
        ],
        image: '/xplore-assets/671070ae7593bf76f8472550_Trip_8_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Eksplorasi Bebas & Kepulangan',
        bullets: [
          'Pagi bebas untuk berbelanja oleh-oleh atau berjalan santai di pusat bersejarah Roma',
          'Transfer ke bandara untuk keberangkatan pulang atau perpanjangan liburan Anda di Italia',
        ],
        image: '/xplore-assets/671070b493f2db79b23dbb47_Trip_8_-_5.webp',
      },
    ],
    gallery: [
      '/xplore-assets/67107a2bcb4ba8435d6ad0ab_Gallery_Trip_8_01.avif',
      '/xplore-assets/67107a316dbaef86be4aedf5_Gallery_Trip_8_02.avif',
      '/xplore-assets/67107a3757d7c4076a3799b8_Gallery_Trip_8_03.avif',
    ],
    featured: true,
  },
  {
    slug: 'historic-mediterranean-voyage',
    title: 'Pelayaran Bersejarah Mediterania',
    location: 'Athena & Mediterania',
    duration: '5 hari, 4 malam',
    homeDuration: '5 hari, 4 malam',
    packagesCardDuration: '5 hari, 4 malam',
    price: '1899',
    quota: '20 Peserta',
    schedule: '11 Desember 2024 hingga 15 Desember 2024',
    coverImage: '/xplore-assets/67106640be89304a2b446ab1_Trip_07_Cover.webp',
    heroImage: '/xplore-assets/67106660a84fb8012ef9f55d_Trip_07_Full.avif',
    shortDescription:
      'Temukan sejarah kaya, lanskap menawan, dan budaya semarak saat Anda berlayar melintasi perairan jernih Laut Mediterania.',
    description:
      'Jelajahi keajaiban kuno Mediterania sembari melintasi kota-kota pesisir yang sarat sejarah berabad-abad. Dari reruntuhan purbakala dan situs Warisan Dunia UNESCO hingga kota tua menawan dan pantai bermandikan matahari, pelayaran ini memadukan petualangan serta relaksasi secara harmonis. Nikmati laut biru toska, tur berpemandu di situs bersejarah, dan hidangan khas Mediterania yang menggugah selera.',
    includes: [
      'Akomodasi kabin mewah di atas kapal pesiar',
      'Sarapan, makan siang, dan makan malam harian dengan sajian khas Mediterania',
      'Tur berpemandu ke situs bersejarah dan Warisan Dunia UNESCO',
      'Eksplorasi Valletta, Malta – Kota Warisan Dunia UNESCO',
      'Tur kota tua Palermo, Sisilia sebelum kepulangan',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, perawatan spa, dll.)',
      'Ekskursi opsional di luar jadwal perjalanan',
      'Minuman beralkohol dan tip untuk kru kapal',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Keberangkatan dari Athena, Yunani',
        bullets: [
          'Tiba di Athena dan naik ke kapal pesiar mewah Anda',
          'Minuman penyambutan dan makan malam saat kapal berlayar dari pelabuhan bersejarah Piraeus',
          'Menikmati panorama malam Laut Aegea dari dek kapal',
        ],
        image: '/xplore-assets/67106ee9fb2e2ec485507b34_Trip_7_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Santorini, Yunani – Menjelajahi Reruntuhan Kuno',
        bullets: [
          'Tiba pagi hari di Santorini yang terkenal dengan bangunan putih berkubah birunya',
          'Tur berpemandu menuju situs purbakala Akrotiri',
          'Waktu bebas menjelajahi pulau atau bersantai di Pantai Merah yang ikonik',
        ],
        image: '/xplore-assets/67106ef383172b416958f26e_Trip_7_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Kreta, Yunani – Istana Knossos & Budaya Lokal',
        bullets: [
          'Tiba di Kreta, pulau terbesar di Yunani yang kaya kisah mitologi',
          'Mengunjungi Istana Knossos yang legendaris',
          'Makan siang di taverna tradisional Kreta dan mencicipi hidangan lokal',
          'Opsi kunjungan sore ke desa lokal atau perkebunan zaitun',
        ],
        image: '/xplore-assets/67106efa7b3c310398595844_Trip_7_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Valletta, Malta – Eksplorasi Warisan Dunia UNESCO',
        bullets: [
          'Kapal bersandar pagi hari di pelabuhan Valletta',
          'Mengunjungi Katedral St. John dan Istana Grandmaster',
          'Opsi tur berpemandu ke kota kuno Mdina',
          'Kembali ke kapal untuk jamuan makan malam perpisahan',
        ],
        image: '/xplore-assets/67106effd0bc60ad235514c8_Trip_7_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Turun Kapal di Palermo, Sisilia',
        bullets: [
          'Tiba di pelabuhan Palermo pada pagi hari',
          'Tur jalan kaki menyusuri pusat bersejarah Palermo',
          'Makan siang perpisahan sebelum transfer menuju bandara',
        ],
        image: '/xplore-assets/67106f04a58bcd73a0ded58f_Trip_7_-_5.webp',
      },
    ],
    gallery: [
      '/xplore-assets/671079551bfbb88a06324e78_Gallery_Trip_7_01.avif',
      '/xplore-assets/671079236757aea0fac2abdd_Gallery_Trip_7_01.webp',
      '/xplore-assets/67107964e2ff495668ea3aad_Gallery_Trip_7_03.webp',
    ],
    featured: true,
  },
  {
    slug: 'wildlife-safari-expedition',
    title: 'Ekspedisi Safari Satwa Liar',
    location: 'Nairobi, Kenya',
    duration: '7 hari, 6 malam',
    homeDuration: '7 hari, 6 malam',
    packagesCardDuration: '7 hari, 6 malam',
    price: '1899',
    quota: '20 Peserta',
    schedule: '14 November 2024 hingga 20 November 2024',
    coverImage: '/xplore-assets/671065f227b3e30175427534_Trip_06_Cover.webp',
    heroImage: '/xplore-assets/6710660fabc19ec4b67f1608_Trip_06_Full.avif',
    shortDescription:
      'Lacak satwa liar yang megah, jelajahi ekosistem beragam, dan rasakan sensasi safari mencari satwa ikonik Afrika. Petualangan seumur hidup menanti Anda!',
    description:
      'Petualangan mendebarkan ini membawa Anda jauh ke kawasan dengan keanekaragaman hayati paling memukau, tempat Anda menyaksikan satwa liar megah di habitat alaminya. Mulai dari melacak satwa besar di sabana terbuka hingga mengamati satwa langka di hutan lebat, setiap hari menawarkan perjumpaan alam yang tak terlupakan bersama pemandu profesional dan wawasan konservasi.',
    includes: [
      'Akomodasi di safari lodge mewah dan tenda eksklusif',
      'Game drive pagi dan sore bersama pemandu satwa profesional',
      'Jalan kaki alam berpemandu dan pelayaran sungai',
      'Safari Jalan Kaki & Wisata Perahu Sungai',
      'Safari Balon Udara Pagi & Game Drive Sore',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, perawatan spa, dll.)',
      'Aktivitas opsional di luar jadwal perjalanan',
      'Tip untuk pemandu, pengemudi, dan staf lodge',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan & Game Drive Matahari Terbenam',
        bullets: [
          'Tiba di safari lodge dan proses check-in',
          'Teh sore hangat sekaligus pengarahan singkat agenda safari',
          'Game drive menjelang senja untuk perjumpaan pertama dengan satwa liar',
          'Makan malam penyambutan di bawah taburan bintang Afrika',
        ],
        image: '/xplore-assets/671078124faa84026fe3ba47_Trip_6_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Game Drive Pagi & Kunjungan Desa Lokal',
        bullets: [
          'Game drive pagi hari menyaksikan aktivitas predator sabana',
          'Kembali ke lodge untuk sarapan dan waktu bersantai',
          'Kunjungan budaya ke desa masyarakat setempat pada sore hari',
          'Menikmati senja dan makan malam hangat di lodge',
        ],
        image: '/xplore-assets/6710781c74bda298070f31b9_Trip_6_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Petualangan Safari Seharian Penuh',
        bullets: [
          'Menjelajahi taman nasional seharian penuh bersama kendaraan safari',
          'Makan siang piknik di tengah panorama sabana liar',
          'Menghabiskan sore hari mengamati kawanan gajah dan jerapah',
          'Kembali ke perkemahan untuk makan malam dan mengamati langit malam',
        ],
        image: '/xplore-assets/6710782656e2de7f49bb78e1_Trip_6_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Safari Jalan Kaki & Pelayaran Sungai',
        bullets: [
          'Memulai pagi dengan safari jalan kaki berpemandu penuh edukasi',
          'Pelayaran perahu sore hari mengamati kuda nil dan buaya di tepi sungai',
          'Bermalam di penginapan tepi sungai yang tenang',
        ],
        image: '/xplore-assets/6710782f3ff4a5f7239f00c1_Trip_6_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Safari Balon Udara & Game Drive Sore',
        bullets: [
          'Terbang pagi dengan balon udara menikmati sabana dari langit',
          'Game drive sore mengeksplorasi sisi lain kawasan konservasi',
          'Bersantai sambil makan malam di dekat api unggun',
        ],
        image: '/xplore-assets/6710783b64c5072a7a3da422_Trip_6_-_5.webp',
      },
      {
        day: 'HARI 06',
        title: 'Konservasi Satwa & Fotografi Sabana',
        bullets: [
          'Kunjungan ke pusat konservasi untuk mengenal upaya pelestarian satwa langka',
          'Sesi fotografi alam di titik pengamatan terbaik sabana',
          'Makan malam perpisahan dengan hidangan panggang khas Afrika Timur',
        ],
        image: '/xplore-assets/6710783b64c5072a7a3da422_Trip_6_-_5.webp',
      },
      {
        day: 'HARI 07',
        title: 'Sarapan Pagi & Kepulangan ke Nairobi',
        bullets: [
          'Sarapan santai sambil menikmati pemandangan pagi sabana',
          'Check-out dan perjalanan kembali menuju Nairobi',
          'Transfer ke bandara untuk penerbangan pulang Anda',
        ],
        image: '/xplore-assets/671078124faa84026fe3ba47_Trip_6_-_1.webp',
      },
    ],
    gallery: [
      '/xplore-assets/671078a2e2ff495668e9bc90_Gallery_Trip_6_01.avif',
      '/xplore-assets/671078a65beac7be33bb59fc_Gallery_Trip_6_02.webp',
      '/xplore-assets/671078b2e2ff495668e9c7cd_Gallery_Trip_6_03.webp',
    ],
    featured: true,
  },
  {
    slug: 'mountain-odyssey-adventure',
    title: 'Petualangan Jelajah Pegunungan',
    location: 'Kathmandu, Nepal',
    duration: '5 hari, 4 malam',
    homeDuration: '5 hari, 4 malam',
    packagesCardDuration: '5 hari, 4 malam',
    price: '899',
    quota: '8 Peserta',
    schedule: '13 Agustus 2024 hingga 17 Agustus 2024',
    coverImage: '/xplore-assets/671065c6a336670f81df2fc2_Trip_05_Cover.webp',
    heroImage: '/xplore-assets/671065e17d40e1d47501c8d1_Trip_05_Full.avif',
    shortDescription:
      'Mendaki melintasi lanskap pegunungan megah, menelusuri lembah tersembunyi, dan bermalam di pondok gunung yang hangat untuk perpaduan petualangan sempurna.',
    description:
      'Petualangan ini dirancang bagi pencinta alam dan penjelajah yang siap merasakan kemegahan pegunungan Himalaya. Susuri hutan alpen, lintasi punggung bukit menakjubkan, dan temukan lembah tersembunyi serta danau sejernih kristal. Baik saat menaklukkan jalur menantang maupun menikmati matahari terbit dari pondok gunung, perjalanan ini menghadirkan keseimbangan sempurna antara adrenalin dan ketenangan alam.',
    includes: [
      'Akomodasi di pondok pegunungan dan kabin hangat',
      'Makan harian (sarapan, makan siang, makan malam) khas lokal dan tradisional',
      'Pemandu gunung profesional dan dukungan perlengkapan trekking',
      'Eksplorasi Tepi Danau & Jalur Hutan Alpen',
      'Perjalanan turun dan layanan antar kembali ke kota',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, camilan tambahan, dll.)',
      'Aktivitas opsional di luar jadwal (misalnya panjat tebing)',
      'Tip untuk pemandu dan kru pendukung',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan & Base Camp Pegunungan',
        bullets: [
          'Tiba di base camp yang terletak di jantung kawasan pegunungan',
          'Bertemu pemandu untuk pengarahan rute dan pemeriksaan perlengkapan',
          'Bermalam di pondok pegunungan yang nyaman',
        ],
        image: '/xplore-assets/6710777799e7306264d3db18_Gallery_Trip_5_01.webp',
      },
      {
        day: 'HARI 02',
        title: 'Trekking Alpen & Celah Pegunungan',
        bullets: [
          'Memulai pendakian menyusuri jalur hutan pegunungan',
          'Mendaki celah gunung dengan panorama puncak bersalju di sekeliling',
          'Makan siang piknik di tepi aliran sungai gunung yang jernih',
        ],
        image: '/xplore-assets/6710777e99e7306264d3e356_Gallery_Trip_5_02.webp',
      },
      {
        day: 'HARI 03',
        title: 'Tantangan Puncak Matahari Terbit',
        bullets: [
          'Mencapai puncak pandang terdekat untuk menyaksikan matahari terbit tak terlupakan',
          'Turun melalui lanskap berbatu dan menjelajahi lembah tersembunyi',
          'Waktu bebas untuk beristirahat atau mengikuti aktivitas opsional',
        ],
        image: '/xplore-assets/6710778385e3dd7756b98e8f_Gallery_Trip_5_03.webp',
      },
      {
        day: 'HARI 04',
        title: 'Eksplorasi Danau Alpen & Jalur Hutan',
        bullets: [
          'Berjalan menyusuri jalur hutan menuju danau pegunungan yang jernih',
          'Menikmati udara segar dan bersantai di tepi danau',
          'Kembali ke kabin untuk makan malam hangat bersama rombongan',
        ],
        image: '/xplore-assets/6710777799e7306264d3db18_Gallery_Trip_5_01.webp',
      },
      {
        day: 'HARI 05',
        title: 'Perjalanan Turun & Kepulangan',
        bullets: [
          'Menyusuri jalur turun berkelok dengan pemandangan lembah yang memukau',
          'Kembali ke base camp untuk makan siang perpisahan sebelum pulang',
        ],
        image: '/xplore-assets/6710777e99e7306264d3e356_Gallery_Trip_5_02.webp',
      },
    ],
    gallery: [
      '/xplore-assets/6710777799e7306264d3db18_Gallery_Trip_5_01.webp',
      '/xplore-assets/6710777e99e7306264d3e356_Gallery_Trip_5_02.webp',
      '/xplore-assets/6710778385e3dd7756b98e8f_Gallery_Trip_5_03.webp',
    ],
    featured: false,
  },
  {
    slug: 'river-expedition-in-thuringia',
    title: 'Ekspedisi Sungai di Thuringia',
    location: 'Thuringia, Jerman',
    duration: '6 hari, 5 malam',
    homeDuration: '6 hari, 5 malam',
    packagesCardDuration: '6 hari, 5 malam',
    price: '899',
    quota: '8 Peserta',
    schedule: '9 Juli 2024 hingga 15 Juli 2024',
    coverImage: '/xplore-assets/671065b5d9d5904a25d0183a_Trip_04_Cover.webp',
    heroImage: '/xplore-assets/671065b5d9d5904a25d0183a_Trip_04_Cover.webp',
    shortDescription:
      'Jelajahi sungai-sungai indah Thuringia dalam ekspedisi menembus hutan hijau dan kota bersejarah. Dayung santai menyusuri perairan tenang di jantung Jerman.',
    description:
      'Mulailah Ekspedisi Sungai tak terlupakan di Thuringia, tempat alam asri dan sejarah berpadu di jantung Jerman. Mendayung menyusuri aliran sungai tenang yang melintasi Hutan Thuringia, menemukan lembah tersembunyi, dan singgah di kota-kota abad pertengahan yang menawan. Sangat cocok bagi pencinta kegiatan luar ruang yang mendambakan petualangan air sekaligus ketenangan lanskap Eropa.',
    includes: [
      'Akomodasi di hotel, wisma lokal, dan kabin tepi danau',
      'Sarapan harian serta makan siang dan makan malam pilihan khas daerah',
      'Tiket masuk kastil, biara, dan situs bersejarah',
      'Kunjungan Sungai Saale & Kastil Rudelsburg',
      'Eksplorasi Sungai Werra & Kota Eisenach',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, perawatan spa, dll.)',
      'Aktivitas opsional di luar jadwal perjalanan',
      'Tip untuk pemandu dan pengemudi',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan di Erfurt',
        bullets: [
          'Tiba di kota bersejarah Erfurt dan check-in hotel',
          'Makan malam penyambutan dengan hidangan spesial khas Thuringia',
        ],
        image: '/xplore-assets/670f5ef44bb2a4196df05380_Trip_4_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Mendayung di Taman Nasional Hainich',
        bullets: [
          'Memulai ekspedisi sungai bersama pemandu berpengalaman',
          'Mendayung santai di perairan tenang dikelilingi hutan lebat dan satwa alami',
          'Makan siang piknik di tepian sungai',
          'Bermalam di wisma nyaman dekat taman nasional',
        ],
        image: '/xplore-assets/670f5efc8b542ae7c7ba8e70_Trip_4_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Sungai Unstrut – Naumburg',
        bullets: [
          'Melanjutkan perjalanan menyusuri aliran Sungai Unstrut',
          'Mengunjungi Naumburg, kota bersejarah Warisan Dunia UNESCO',
          'Bermalam di penginapan tradisional setempat',
        ],
        image: '/xplore-assets/670f5f03cf2da94a03254c47_Trip_4_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Sungai Saale – Kastil Rudelsburg',
        bullets: [
          'Mendayung menyusuri panorama lembah Sungai Saale',
          'Singgah mengunjungi reruntuhan megah Kastil Rudelsburg',
          'Menikmati makan siang tradisional di kedai tepi sungai',
        ],
        image: '/xplore-assets/670f5f0a9f617ea70ce08073_Trip_4_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Sungai Werra – Eisenach',
        bullets: [
          'Melanjutkan pelayaran kano di Sungai Werra',
          'Mengunjungi Kastil Wartburg yang terkenal di Eisenach',
          'Bermalam di hotel nyaman di pusat kota Eisenach',
        ],
        image: '/xplore-assets/670f5f13854570b8ec60322f_Trip_4_-_5.webp',
      },
      {
        day: 'HARI 06',
        title: 'Sarapan Santai & Kepulangan via Erfurt',
        bullets: [
          'Sarapan pagi dan waktu singkat berbelanja suvenir khas Jerman',
          'Transfer kembali ke Erfurt untuk perjalanan pulang Anda',
        ],
        image: '/xplore-assets/670f5ef44bb2a4196df05380_Trip_4_-_1.webp',
      },
    ],
    gallery: [
      '/xplore-assets/6710770f6761bcf051d29cda_Gallery_Trip_4_01.avif',
      '/xplore-assets/6710771438dc662a34c7c52b_Gallery_Trip_4_02.avif',
      '/xplore-assets/67107718c4dd72e6251eb43a_Gallery_Trip_4_03.avif',
    ],
    featured: false,
  },
  {
    slug: 'cultural-immersion-in-morocco',
    title: 'Menyelami Budaya Maroko',
    location: 'Marrakech, Maroko',
    duration: '6 hari, 5 malam',
    homeDuration: '6 hari, 5 malam',
    packagesCardDuration: '6 hari, 5 malam',
    price: '1199',
    quota: '10 Peserta',
    schedule: '11 Juni 2024 hingga 16 Juni 2024',
    coverImage: '/xplore-assets/671065a338dc662a34bb2a24_Trip_03_Cover.webp',
    heroImage: '/xplore-assets/670f0dc44312ee09eb0f5fc9_Trip_3_Full_Image.avif',
    shortDescription:
      'Dari pasar souk Marrakech yang semarak hingga Gurun Sahara yang megah, rasakan tradisi autentik Maroko, jelajahi kota kuno, dan nikmati kuliner rempah khasnya.',
    description:
      'Perjalanan ini membawa Anda menelusuri kota-kota berwarna Maroko, medina kuno, dan lanskap gurun yang mempesona. Jelajahi pasar tradisional Marrakech, kagumi keajaiban arsitektur Fes, dan rasakan pengalaman menunggang unta di Gurun Sahara. Rasakan keramahan autentik Maroko serta perpaduan budaya Arab, Berber, dan Eropa yang memikat.',
    includes: [
      'Trekking unta dan bermalam di perkemahan Gurun Sahara',
      'Akomodasi di riad mewah dan tenda gurun eksklusif',
      'Sarapan harian serta makan siang dan makan malam pilihan',
      'Tur situs sejarah dan arsitektur budaya Maroko',
      'Eksplorasi ibu kota bersejarah Maroko',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, perawatan spa, dll.)',
      'Aktivitas opsional di luar jadwal perjalanan',
      'Tip untuk pemandu dan pengemudi',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan & Eksplorasi Casablanca',
        bullets: [
          'Tiba di Casablanca dan check-in akomodasi',
          'Mengunjungi landmark budaya dan arsitektur ikonik Casablanca',
          'Menikmati makan siang tradisional khas Maroko',
        ],
        image: '/xplore-assets/670f0d2ce4225f2976fd2871_Trip_3_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Gerbang Afrika & Eropa di Tangier',
        bullets: [
          'Menjelajahi kawasan bersejarah Kasbah dan Medina',
          'Mengunjungi Museum American Legation',
          'Jalan santai sore hari menyusuri tepi pantai Tangier',
        ],
        image: '/xplore-assets/670f0d2f4e9bfff84abea944_Trip_3_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Mutiara Biru Maroko – Chefchaouen',
        bullets: [
          'Mengunjungi Museum Kasbah di kota dinding biru',
          'Menyusuri mata air jernih Ras Elma',
          'Menikmati pertunjukan seni dan musik budaya lokal',
        ],
        image: '/xplore-assets/670f0d343bbc424219ecfe93_Trip_3_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Keajaiban Sejarah & Budaya di Fes',
        bullets: [
          'Mengunjungi Madrasah Bou Inania dengan ukiran klasiknya',
          'Menikmati makan siang autentik Maroko di medina',
          'Menjelajahi Universitas Al Quaraouiyine yang legendaris',
        ],
        image: '/xplore-assets/670f0d3987d182fd0d5f139f_Trip_3_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Ibu Kota Bersejarah Maroko – Rabat',
        bullets: [
          'Mengunjungi Istana Kerajaan dan Menara Hassan',
          'Makan siang santai di restoran lokal pilihan',
          'Berjalan menikmati keindahan Taman Andalusia',
        ],
        image: '/xplore-assets/670f0d3c8934a4f891854d4a_Trip_3_-_5.webp',
      },
      {
        day: 'HARI 06',
        title: 'Belanja Oleh-Oleh & Kepulangan',
        bullets: [
          'Waktu pagi santai berbelanja rempah dan kerajinan kulit khas Maroko',
          'Transfer ke bandara untuk penerbangan pulang Anda',
        ],
        image: '/xplore-assets/670f0d2ce4225f2976fd2871_Trip_3_-_1.webp',
      },
    ],
    gallery: [
      '/xplore-assets/670f0d80d271fc44f6f41daf_Gallery_Trip_3_01.avif',
      '/xplore-assets/670f0d8472f9f46ccd71be17_Gallery_Trip_3_02.avif',
      '/xplore-assets/670f0d88b847b67e41ac340f_Gallery_Trip_3_03.avif',
    ],
    featured: false,
  },
  {
    slug: 'cruise-getaway-expedition',
    title: 'Ekspedisi Liburan Kapal Pesiar',
    location: 'Kepulauan Karibia',
    duration: '5 hari, 4 malam',
    homeDuration: '5 hari, 4 malam',
    packagesCardDuration: '5 hari, 4 malam',
    price: '1799',
    quota: '25 Peserta',
    schedule: '1 Februari 2024 hingga 7 Oktober 2024',
    coverImage: '/xplore-assets/67106535be89304a2b436fc8_Trip_02_Cover.webp',
    heroImage: '/xplore-assets/6710819a27b3e30175569da6_Full_page_2.avif',
    shortDescription:
      'Berlayar melintasi perairan sebening kristal, jelajahi pulau tropis, dan nikmati semarak budaya Karibia dengan pantai berpasir putih serta ekskursi seru.',
    description:
      'Memperkenalkan Ekspedisi Liburan Kapal Pesiar menuju Kepulauan Karibia, pelarian sempurna bagi Anda yang mencari perpaduan petualangan dan kemewahan. Berlayar di laut biru jernih, singgah di pulau-pulau eksotis, dan rasakan hangatnya budaya Karibia. Baik bersantai di pantai maupun snorkeling bersama satwa laut, perjalanan ini menghadirkan liburan tak terlupakan.',
    includes: [
      'Akomodasi di kabin kapal pesiar kelas mewah',
      'Hidangan gourmet harian (sarapan, makan siang, makan malam)',
      'Asuransi perjalanan & layanan transfer pelabuhan',
      'Eksplorasi Budaya Lokal Karibia',
      'Petualangan Pulau & Air Terjun Tropis',
    ],
    excludes: [
      'Pengeluaran pribadi (belanja, perawatan spa, dll.)',
      'Tiket penerbangan internasional & biaya visa',
      'Ekskursi darat opsional dan tur khusus',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Keberangkatan Kapal di Karibia',
        bullets: [
          'Naik ke kapal pesiar dan beristirahat di kabin mewah Anda',
          'Menjelajahi berbagai fasilitas rekreasi di atas kapal',
          'Menyaksikan pertunjukan hiburan malam yang meriah',
        ],
        image: '/xplore-assets/670e0e3980484b45dfa28d8f_Trip_1_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Hari Relaksasi di Laut Lepas',
        bullets: [
          'Menikmati pelayaran santai di tengah lautan tropis',
          'Memanjakan diri dengan layanan spa dan kolam dek',
          'Mengikuti kelas kebugaran atau lokakarya kreatif di kapal',
        ],
        image: '/xplore-assets/670e0e3f47c2e8a732938b58_Trip_1_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Snorkeling & Eksplorasi Bawah Laut',
        bullets: [
          'Mengikuti ekskursi snorkeling di perairan jernih',
          'Mengunjungi Stingray City yang terkenal',
          'Makan malam romantis di kapal dengan panorama samudra',
        ],
        image: '/xplore-assets/670e0e441039f87d6fc712c3_Trip_1_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Penjelajahan Budaya Pulau',
        bullets: [
          'Mencicipi kuliner khas pulau Karibia',
          'Menghabiskan sore hari berbelanja kerajinan tangan setempat',
          'Makan malam istimewa di atas kapal bersama pemandangan laut',
        ],
        image: '/xplore-assets/670e0e4b209bd31478b2fe2f_Trip_1_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Petualangan Air Terjun & Kepulangan',
        bullets: [
          'Menikmati pagi santai di pulau tropis terakhir',
          'Singgah di pasar lokal untuk mencari buah tangan',
          'Transfer ke bandara untuk penerbangan pulang Anda',
        ],
        image: '/xplore-assets/670e0e4fbddad1f1cfec3c34_Trip_1_-_5.webp',
      },
    ],
    gallery: [
      '/xplore-assets/670e0e5d646f435f1776a2ab_Gallery_Trip_1.avif',
      '/xplore-assets/670e0e6b342e799aac2ee482_Gallert_Trip_2.avif',
      '/xplore-assets/670e0e7047c2e8a73293c566_Gallery_Trip_3.avif',
    ],
    featured: false,
  },
  {
    slug: 'tropical-paradise-recreation',
    title: 'Rekreasi Surga Tropis Bali',
    location: 'Bali, Indonesia',
    duration: '7 hari, 6 malam',
    homeDuration: '7 hari, 6 malam',
    packagesCardDuration: '7 hari, 6 malam',
    price: '999',
    quota: '20 Tersedia',
    schedule: '10 September 2024 hingga 16 Oktober 2024',
    coverImage: '/xplore-assets/6710649d3ff4a5f72390a7b3_Trip_01_Cover.webp',
    heroImage: '/xplore-assets/670de2203c2a05d69d1c0dcb_yGB3UY4oAlbx9DZtyvzZ4ZXpkU.avif',
    shortDescription:
      'Singkap keindahan ketenangan tropis Pulau Dewata. Dari pantai bermandikan mentari hingga kekayaan budaya Bali, perjalanan ini menghadirkan pelarian yang menenangkan.',
    description:
      'Memperkenalkan Paket Rekreasi Surga Tropis kami, kurasi terbaik kehidupan pulau tropis untuk pengalaman liburan yang tak terlupakan. Selami perairan biru jernih, bersantai di pantai berpasir lembut, dan nikmati harmoni budaya Bali yang memikat. Inilah tiket menuju liburan impian tempat relaksasi, petualangan, dan keindahan alam menyatu sempurna.',
    includes: [
      'Akomodasi di resor mewah tepi pantai',
      'Sarapan, makan siang, dan makan malam harian',
      'Asuransi perjalanan & antar-jemput bandara',
      'Petualangan Pulau & Olahraga Air',
      'Island Hopping menuju Kepulauan Gili',
    ],
    excludes: [
      'Pengeluaran pribadi (suvenir, spa tambahan, dll.)',
      'Pajak bandara internasional & tiket pesawat',
      'Ekskursi opsional di luar jadwal',
    ],
    itinerary: [
      {
        day: 'HARI 01',
        title: 'Kedatangan di Bali',
        bullets: [
          'Disambut minuman selamat datang yang menyegarkan di resor',
          'Jalan santai menikmati angin pantai dan suasana tropis',
          'Makan malam istimewa dengan sajian khas Nusantara',
        ],
        image: '/xplore-assets/670e155c112791cd601f91c9_Trip_2_-_1.webp',
      },
      {
        day: 'HARI 02',
        title: 'Eksplorasi Pantai & Olahraga Air',
        bullets: [
          'Sesi yoga pagi yang menenangkan di tepi pantai',
          'Jelajah pantai-pantai indah dan mencoba aktivitas olahraga air',
          'Bersantai di sore hingga malam hari di area resor',
        ],
        image: '/xplore-assets/670e155fcdd7ceb531b0aa90_Trip_2_-_2.webp',
      },
      {
        day: 'HARI 03',
        title: 'Perjumpaan Budaya Ubud',
        bullets: [
          'Mengunjungi Pura Tirta Empul yang sakral dan asri',
          'Menjelajahi Pasar Seni Tradisional Ubud',
          'Menyaksikan pertunjukan tari tradisional Bali di Puri Ubud',
        ],
        image: '/xplore-assets/670e1564b3dffa1dfe070989_Trip_2_-_3.webp',
      },
      {
        day: 'HARI 04',
        title: 'Petualangan Bawah Laut',
        bullets: [
          'Snorkeling atau menyelam menikmati keindahan terumbu karang',
          'Bersantai menikmati matahari terbenam di beach club',
          'Makan malam hidangan laut segar di tepi pantai',
        ],
        image: '/xplore-assets/670e1568133ffee5c3d32b5a_Trip_2_-_4.webp',
      },
      {
        day: 'HARI 05',
        title: 'Island Hopping Kepulauan Gili',
        bullets: [
          'Menyeberang dengan kapal cepat menuju Kepulauan Gili',
          'Snorkeling di perairan jernih bersama penyu laut',
          'Menikmati makan siang hidangan laut langsung di tepi pantai',
        ],
        image: '/xplore-assets/670e156d112791cd601f9cd5_Trip_2_-_5.webp',
      },
      {
        day: 'HARI 06',
        title: 'Relaksasi Resor & Senja Uluwatu',
        bullets: [
          'Pagi santai menikmati fasilitas kolam renang dan pantai resor',
          'Kunjungan sore menikmati panorama tebing dan matahari terbenam',
          'Makan malam perpisahan hangat bersama seluruh peserta',
        ],
        image: '/xplore-assets/670e156d112791cd601f9cd5_Trip_2_-_5.webp',
      },
      {
        day: 'HARI 07',
        title: 'Sarapan Pagi & Kepulangan',
        bullets: [
          'Sarapan santai sebelum waktu check-out resor',
          'Antar menuju Bandara Internasional Ngurah Rai untuk kepulangan',
        ],
        image: '/xplore-assets/670e155c112791cd601f91c9_Trip_2_-_1.webp',
      },
    ],
    gallery: [
      '/xplore-assets/670e0e5d646f435f1776a2ab_Gallery_Trip_1.avif',
      '/xplore-assets/670e167c47c2e8a7329aa213_Gallery_Trip_1_02.avif',
      '/xplore-assets/670e1686fa8cebe32d6504d4_Gallery_Trip_1_03.avif',
    ],
    featured: false,
  },
];
