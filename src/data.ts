export interface GearItem {
  id: string;
  name: string;
  price: number; // in IDR
  category: 'tenda' | 'tas' | 'masak' | 'tidur' | 'aksesoris' | 'paket';
  unit: string;
  image?: string;
  description?: string;
  highlights?: string[];
}

export interface Review {
  name: string;
  rating: number;
  time: string;
  text: string;
  avatarLetter: string;
}

export const GEAR_ITEMS: GearItem[] = [
  // --- Tenda & Shelter ---
  {
    id: 'tenda-go-2',
    name: 'Tenda Great Outdoor (GO) Kap 2 Orang',
    price: 25000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda double layer tangguh berkapasitas 2 orang, sangat cocok untuk pemula dan cuaca berangin.',
    highlights: ['Double layer', 'Kapasitas 2 Orang', 'Tahan badai ringan']
  },
  {
    id: 'tenda-kap-2p-dl',
    name: 'Tenda Dome Kap 2 Orang Double Layer Premium',
    price: 37000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda double layer premium dengan ruang vestibule (teras) yang lebih lapang.',
    highlights: ['Double layer premium', 'Vestibule luas', 'Kapasitas 2 Orang']
  },
  {
    id: 'tenda-kap-2-3',
    name: 'Tenda Dome Kap 2-3 Orang',
    price: 35000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda kapasitas medium yang fleksibel, seimbang antara berat dan luas ruang.',
    highlights: ['Double layer', 'Kapasitas 2-3 Orang', 'Sirkulasi udara bagus']
  },
  {
    id: 'tenda-kap-4-5',
    name: 'Tenda Dome Kap 4-5 Orang',
    price: 50000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda berukuran besar, sangat cocok untuk camping keluarga atau kelompok sedang.',
    highlights: ['Kapasitas 4-5 Orang', 'Double layer lebar', 'Plafon tinggi']
  },
  {
    id: 'tenda-kap-4p-dl',
    name: 'Tenda Dome Kap 4 Orang Double Layer Premium',
    price: 40000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda berkapasitas 4 orang yang didesain tangguh menghadapi hujan lebat di dataran tinggi.',
    highlights: ['Double layer', 'Kapasitas 4 Orang', 'Anti badai & air']
  },
  {
    id: 'tenda-2p-sl',
    name: 'Tenda Dome Kap 2 Orang Single Layer',
    price: 20000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda super ringan single layer, cocok untuk camping santai atau area cuaca teduh.',
    highlights: ['Ultralight', 'Kapasitas 2 Orang', 'Praktis didirikan']
  },
  {
    id: 'tenda-4p-sl',
    name: 'Tenda Dome Kap 4 Orang Single Layer',
    price: 25000,
    category: 'tenda',
    unit: 'hari',
    description: 'Tenda kapasitas 4 orang dengan model single layer yang mengutamakan portabilitas.',
    highlights: ['Ringan dibawa', 'Kapasitas 4 Orang', 'Ekonomis']
  },
  {
    id: 'flysheet-2x3',
    name: 'Flysheet Waterproof 2x3 Meter',
    price: 10000,
    category: 'tenda',
    unit: 'hari',
    description: 'Pelindung tambahan dari hujan maupun teriknya matahari untuk dipasang di atas tenda/teritisan.',
    highlights: ['Bahan parasit coating', '6 lubang tali', 'Waterproof']
  },
  {
    id: 'flysheet-3x4',
    name: 'Flysheet Waterproof 3x4 Meter',
    price: 15000,
    category: 'tenda',
    unit: 'hari',
    description: 'Flysheet ukuran ekstra luas untuk ruang kumpul kelompok atau dapur umum darurat.',
    highlights: ['Ukuran 3x4 meter', 'Multi-fungsi', 'Waterproof kuat']
  },
  {
    id: 'tiang-flysheet',
    name: 'Tiang Flysheet (Set)',
    price: 10000,
    category: 'tenda',
    unit: 'hari',
    description: 'Set tiang penyangga flysheet yang kuat dan dapat diatur tingginya.',
    highlights: ['Bahan alloy/besi ringan', 'Knockdown', 'Kuat']
  },

  // --- Tas, Carrier & Pack ---
  {
    id: 'carrier-60l-premium',
    name: 'Tas Carrier 60 Liter Premium',
    price: 30000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas punggung gunung kapasitas besar dengan sandaran punggung ergonomis (backsystem nyaman).',
    highlights: ['Kapasitas 60 Liter', 'Ergonomis backsystem', 'Bahan cordura tebal']
  },
  {
    id: 'carrier-60l-std',
    name: 'Tas Carrier 60 Liter Standard',
    price: 22000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas gunung kapasitas 60 liter dengan berat yang ringan namun tetap memadai untuk logistik.',
    highlights: ['Kapasitas 60 Liter', 'Ringan', 'Banyak kantong samping']
  },
  {
    id: 'carrier-45l',
    name: 'Tas Carrier 45 Liter',
    price: 25000,
    category: 'tas',
    unit: 'hari',
    description: 'Carrier ukuran medium, ideal untuk pendakian singkat 2 hari 1 malam.',
    highlights: ['Kapasitas 45 Liter', 'Compact', 'Saku depan taktis']
  },
  {
    id: 'daypack',
    name: 'Tas Daypack Semi-Carrier',
    price: 20000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas harian serbaguna yang kuat, cocok untuk pendakian tektok atau bepergian santai.',
    highlights: ['Kapasitas 25-30 Liter', 'Nyaman di bahu', 'Desain slim']
  },
  {
    id: 'daypack-mini',
    name: 'Tas Daypack Mini 15-20L',
    price: 9000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas ransel kecil nan praktis, sangat pas untuk menaruh botol minum dsb.',
    highlights: ['Super ringan', 'Praktis', 'Kapasitas 15-20L']
  },
  {
    id: 'hydropack-premium',
    name: 'Tas Hydropack Running Premium',
    price: 25000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas rompi lari yang memiliki slot khusus kantung air (waterbladder) di punggung.',
    highlights: ['Rompi pas badan', 'Slot water bladder', 'Banyak saku kecil']
  },
  {
    id: 'hydropack-std',
    name: 'Tas Hydropack Running / Cyling Standard',
    price: 22000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas backpack hidro taktis yang menjaga asupan cairan Anda saat mendaki cepat.',
    highlights: ['Desain aerodinamis', 'Bahan bernapas', 'Tali dada ganda']
  },
  {
    id: 'tas-running-outdoor',
    name: 'Tas Running Outdoor',
    price: 10000,
    category: 'tas',
    unit: 'hari',
    description: 'Tas kecil yang sangat mantap untuk kegiatan trail running atau fast hiking.',
    highlights: ['Sangat ringan', 'Anti goyang', 'Saku botol depan']
  },
  {
    id: 'tasffsport-10l',
    name: 'Tas Dry Bag Waterproof Taffsport 10L',
    price: 6000,
    category: 'tas',
    unit: 'hari',
    description: 'Kantong tahan air 100% untuk mengamankan barang elektronik, dompet, dan baju ganti.',
    highlights: ['100% Waterproof', 'Kapasitas 10 Liter', 'Sistem roll-top aman']
  },
  {
    id: 'rain-cover',
    name: 'Rain Cover Tas Carrier',
    price: 8000,
    category: 'tas',
    unit: 'hari',
    description: 'Pelindung tambahan dari air hujan dan sabetan semak untuk menjaga carrier tetap bersih.',
    highlights: ['Bahan kedap air', 'Tali elastis pengencang', 'Universal']
  },

  // --- Alat Masak & Makan ---
  {
    id: 'kompor-portable-ext',
    name: 'Kompor Gas Portabel Koper',
    price: 25000,
    category: 'masak',
    unit: 'hari',
    description: 'Kompor portabel berukuran penuh dengan koper pelindung. Paling stabil untuk memasak porsi besar.',
    highlights: ['Pakai gas kaleng', 'Sangat stabil', 'Pemantik otomatis']
  },
  {
    id: 'kompor-portable-std',
    name: 'Kompor Gas Portabel Taktis',
    price: 13000,
    category: 'masak',
    unit: 'hari',
    description: 'Kompor ringkas portabel yang ideal digunakan untuk memasak santai bersama teman.',
    highlights: ['Praktis', 'Mudah dinyalakan', 'Dudukan kokoh']
  },
  {
    id: 'kompor-mawar',
    name: 'Kompor Windproof Model Mawar',
    price: 13000,
    category: 'masak',
    unit: 'hari',
    description: 'Kompor dengan pelindung angin berbentuk kelopak mawar yang dapat dimekarkan/dikuncupkan.',
    highlights: ['Penahan angin built-in', 'Sangat hemat gas', 'Pemantik piezo']
  },
  {
    id: 'kompor-kotak',
    name: 'Kompor Mini Camping Kotak',
    price: 10000,
    category: 'masak',
    unit: 'hari',
    description: 'Kompor lipat super kecil berukuran saku, andalan para pencari bobot teringan.',
    highlights: ['Ukuran saku', 'Kaki lipat logam', 'Pemantik instan']
  },
  {
    id: 'pan-grill',
    name: 'Pan Grill / Wajan BBQ Camping',
    price: 13000,
    category: 'masak',
    unit: 'hari',
    description: 'Piringan wajan datar untuk memanggang daging, sosis, atau membuat hidangan bakar di alam.',
    highlights: ['Lapisan anti lengket', 'Distribusi panas merata', 'Cocok untuk kompor portabel']
  },
  {
    id: 'nesting-ds-set',
    name: 'Nesting Cookware DS Set Lengkap',
    price: 20000,
    category: 'masak',
    unit: 'hari',
    description: 'Satu set alat masak lengkap (wajan, panci bertingkat, mangkok plastik, sudit) dalam jaring.',
    highlights: ['Komplit', 'Bahan anodized tebal', 'Gagang anti panas lipat']
  },
  {
    id: 'nesting-ds',
    name: 'Nesting Cookware DS Standard (2 Panci)',
    price: 13000,
    category: 'masak',
    unit: 'hari',
    description: 'Perangkat masak standar isi 2 panci bertumpuk yang sangat hemat tempat.',
    highlights: ['Ringkas', 'Bahan anti gores', 'Sangat pas untuk 2-3 orang']
  },
  {
    id: 'nesting-tni',
    name: 'Nesting TNI Legendaris (Alumunium)',
    price: 10000,
    category: 'masak',
    unit: 'hari',
    description: 'Panci tentara berbentuk oval bersejarah, super tebal, anti jebol, dan bisa digantung di atas api unggun.',
    highlights: ['Sangat tangguh', 'Kapasitas besar', 'Bisa gantung di tungku']
  },
  {
    id: 'gas-portable',
    name: 'Gas Kaleng Portabel (Kondisi Isi Penuh)',
    price: 10000,
    category: 'masak',
    unit: 'hari',
    description: 'Gas kaleng Butane berkualitas tinggi untuk persediaan masak sepanjang camping Anda.',
    highlights: ['Kondisi full', 'Butane gas', 'Aman digunakan']
  },
  {
    id: 'gas-kaleng-std',
    name: 'Gas Kaleng Pengganti / Tambahan',
    price: 5000,
    category: 'masak',
    unit: 'hari',
    description: 'Isi ulang bahan bakar gas kaleng taktis untuk kompor portabel.',
    highlights: ['Hemat', 'Aman', 'Suku cadang wajib']
  },
  {
    id: 'tool-set-cook',
    name: 'Tool Set Masak Camping (Capitan / Sendok)',
    price: 10000,
    category: 'masak',
    unit: 'hari',
    description: 'Set spatula, capitan BBQ, parutan taktis, pisau kupas, dll untuk kemudahan memasak.',
    highlights: ['Higienis', 'Lengkap', 'Mudah dibersihkan']
  },
  {
    id: 'egg-box',
    name: 'Egg Box Pelindung Telur (Isi 6)',
    price: 5000,
    category: 'masak',
    unit: 'hari',
    description: 'Wadah plastik khusus dengan bantalan internal untuk mencegah telur pecah selama perjalanan.',
    highlights: ['Anti pecah', 'Kunci rapat', 'Isi 6 butir telur']
  },

  // --- Peralatan Tidur & Istirahat ---
  {
    id: 'sleeping-bag',
    name: 'Sleeping Bag (SB) Parasut / Polar',
    price: 10000,
    category: 'tidur',
    unit: 'hari',
    description: 'Kantung tidur thermal tebal berlapis kain polar di bagian dalam, menjamin tidur nyenyak bebas menggigil.',
    highlights: ['Kain polar hangat', 'Tahan air luar', 'Ritsleting penuh']
  },
  {
    id: 'matras-spon',
    name: 'Matras Outdoor Spon Gulung Premium',
    price: 10000,
    category: 'tidur',
    unit: 'hari',
    description: 'Alas tidur spon tebal bertekstur anti slip untuk isolasi termal maksimal dari tanah dingin.',
    highlights: ['Spon tebal empuk', 'Tali pengikat', 'Anti-slip']
  },
  {
    id: 'matras-std',
    name: 'Matras Camping Spon Standard',
    price: 5000,
    category: 'tidur',
    unit: 'hari',
    description: 'Matras gulung spon hitam klasik penahan lembab tanah gunung.',
    highlights: ['Ekonomis', 'Anti air', 'Mudah dibersihkan']
  },
  {
    id: 'hammock-10k',
    name: 'Hammock Ayunan Camping Premium',
    price: 10000,
    category: 'tidur',
    unit: 'hari',
    description: 'Tempat tidur gantung kain nilon high-grade berserat rapat lengkap dengan tali webbing tebal.',
    highlights: ['Maksimal 150kg', 'Webbing tebal double stitch', 'Sangat rileks']
  },
  {
    id: 'hammock-std',
    name: 'Hammock Ayunan Standard',
    price: 8000,
    category: 'tidur',
    unit: 'hari',
    description: 'Ayunan pohon taktis untuk bersantai menikmati angin sore di hutan pinus Malino.',
    highlights: ['Ringkas', 'Warna cerah tebal', 'Tali webbing mantap']
  },

  // --- Alat Pendukung & Aksesoris ---
  {
    id: 'trekking-pole',
    name: 'Trekking Pole Paduan Seng Alloy',
    price: 10000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Tongkat daki teleskopik berketinggian dinamis untuk meringankan beban lutut saat mendaki.',
    highlights: ['Teleskopik 3 tingkat', 'Grip busa ergonomis', 'Sistem pegas anti-shock']
  },
  {
    id: 'sepatu-outdoor-prm',
    name: 'Sepatu Pendaki Outdoor Semi-Boots',
    price: 25000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Sepatu outdoor dengan sol bergerigi tebal mencengkeram tanah basah, melindung pergelangan kaki.',
    highlights: ['Sol dakar mencengkeram', 'Pelindung pergelangan', 'Tahan cipratan air']
  },
  {
    id: 'sepatu-tracking',
    name: 'Sepatu Tracking Gunung Tangguh',
    price: 28000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Sepatu high cut pelindung kaki yang sangat rekomendasi untuk medan bebatuan licin Gowa-Makassar.',
    highlights: ['Bumper karet depan', 'Sol anti-slip ekstrim', 'Nyaman empuk']
  },
  {
    id: 'meja-lipat',
    name: 'Meja Lipat Aluminium Portabel',
    price: 20000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Meja praktis berbahan aluminium lipat ringan untuk meletakkan kompor dan hidangan santap.',
    highlights: ['Kerangka silang alloy', 'Kapasitas beban 15kg', 'Ringkas dengan tas']
  },
  {
    id: 'kursi-etnik',
    name: 'Kursi Lipat Etnik Outdoor',
    price: 15000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Kursi piknik estetik lipat dengan sandaran nyaman untuk bersantai menyeduh kopi hangat.',
    highlights: ['Kain oxford tebal', 'Kerangka baja kuat', 'Saku botol samping']
  },
  {
    id: 'kacamata-adventure',
    name: 'Kacamata Hitam Sport Polarized',
    price: 10000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Melindungi pandangan dari radiasi UV matahari terik saat mendaki puncak gunung bawakaraeng.',
    highlights: ['Lensa Polarized', 'Anti air & debu', 'Sangat maskulin']
  },
  {
    id: 'topi-rimba',
    name: 'Topi Rimba Outdoor Lebar',
    price: 25000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Topi bundar lebar pelindung leher dan wajah dari gosong akibat sengatan terik berkepanjangan.',
    highlights: ['Tali dagu adjustable', 'Bahan adem berventilasi', 'Gaya penjelajah']
  },
  {
    id: 'sarung-tangan',
    name: 'Sarung Tangan Gunung Hangat',
    price: 10000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Sarung tangan pelindung tusukan ranting berduri dan mendinginkan suhu malam ekstrim.',
    highlights: ['Lapisan grip karet', 'Sisi dalam polar', 'Hangat & fit']
  },
  {
    id: 'headlamp',
    name: 'Headlamp LED Senter Kepala Cas USB',
    price: 10000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Senter kepala dengan baterai isi ulang dan cahaya putih sangat fokus untuk pendakian malam hari.',
    highlights: ['Rechargeable USB', 'Sudut sorot adjustable', 'Sangat terang']
  },
  {
    id: 'headlamp-std',
    name: 'Headlamp LED Senter Kepala Standard',
    price: 7000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Senter kepala baterai hemat daya, andalan mobilitas di sekitar tenda.',
    highlights: ['Cahaya menyebar', 'Ringan sekali', 'Hemat energi']
  },
  {
    id: 'lampu-tenda',
    name: 'Lampu Lentera Tenda Bulat',
    price: 10000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Lampu bohlam gantung khusus tenda memancarkan pendaran cahaya 360 derajat yang cozy.',
    highlights: ['Gantungan carabiner', 'Ada 3 mode terang', 'Cahaya nyaman di mata']
  },
  {
    id: 'tripod',
    name: 'Tripod Hp Lipat Handal',
    price: 15000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Penyangga hp/kamera kokoh untuk berfoto bersama teman dengan pemandangan pegunungan.',
    highlights: ['Aluminium ringan', 'Ketinggian maksimal 1.2M', 'Penjepit hp kokoh']
  },
  {
    id: 'jaket-outdoor',
    name: 'Jaket Windbreaker Outdoor',
    price: 12000,
    category: 'aksesoris',
    unit: 'hari',
    description: 'Jaket penahan angin (windproof) yang krusial menjaga hawa hangat tubuh saat fajar berkabut.',
    highlights: ['Windproof luar luar biasa', 'Ujung lengan elastis', 'Kantong ritsleting']
  },

  // --- Paket Hemat ---
  {
    id: 'paket-rames',
    name: 'Paket Camping Rame-rame Hemat',
    price: 235000,
    category: 'paket',
    unit: 'hari',
    description: 'Semua kebutuhan utama kelompok camp dalam satu paket praktis dan super hemat budget.',
    highlights: [
      '1x Tenda Dome Kap 4-5 Orang',
      '1x Kompor Portabel Taktis + Gas Kaleng',
      '1x Nesting DS Set Lengkap',
      '2x Matras Spon standard',
      '2x Sleeping Bag Hangat',
      '1x Lampu Lentera Tenda',
      '1x Meja Lipat & 2x Kursi Lipat'
    ]
  },
  {
    id: 'paket-piknik',
    name: 'Paket Piknik Santai Seberuntung',
    price: 135000,
    category: 'paket',
    unit: 'hari',
    description: 'Sangat cocok untuk nongkrong estetik sore hari di Malino atau danau tanpa perlu menginap berat.',
    highlights: [
      '1x Tenda Dome Kap 2-3 Orang',
      '1x Kompor Portabel + Gas Kaleng',
      '1x Nesting DS Standard',
      '1x Meja Lipat Aluminium',
      '2x Kursi Lipat Etnik'
    ]
  },
  {
    id: 'paket-tektok',
    name: 'Paket Pendakian Kilat Tektok',
    price: 65000,
    category: 'paket',
    unit: 'hari',
    description: 'Dirancang khusus untuk melahap rute daki cepat pergi-pulang satu hari tanpa berkemah.',
    highlights: [
      '1x Tas Daypack Semi-Carrier',
      '1x Trekking Pole Teleskopik',
      '1x Headlamp LED',
      '1x Kacamata Sport Polarized',
      '1x Sarung Tangan Pendaki'
    ]
  }
];

export const RENTAL_TERMS: string[] = [
  "Harga sewa dihitung per hari / 24 jam dan dihitung sejak waktu pengambilan alat.",
  "Toleransi pengembalian adalah 3 jam. Silakan komunikasikan ke admin jika ada kendala agar tidak didenda.",
  "Setiap penyewa wajib menyerahkan jaminan identitas asli yang masih berlaku (KTP/SIM/KTM/KIS/Kartu Pelajar) atas nama penyewa sendiri.",
  "Untuk pemesanan (booking), diwajibkan membayar uang muka (DP) minimal sebesar 50% dari total sewa.",
  "Peralatan yang sudah dibooking tidak dapat dikurangi jumlahnya pada saat pengambilan untuk menjaga komitmen.",
  "Jika pembokingan dibatalkan atau tidak jadi diambil, maka pembayaran DP yang sudah masuk dianggap hangus dan tidak dapat dikembalikan.",
  "Pelunasan pembayaran dilakukan secara tunai/transfer pada saat pengambilan peralatan outdoor.",
  "Kerusakan alat, robek, patah, atau kehilangan peralatan menjadi tanggung jawab penuh penyewa untuk ganti rugi.",
  "Keterlambatan pengembalian alat melebihi toleransi tanpa konfirmasi ke admin akan dikenakan denda biaya sewa 1 hari penuh.",
  "Segala bentuk tindakan penipuan, penggelapan alat, atau rincian palsu akan langsung dilaporkan ke pihak berwajib.",
  "Menyewa di toko kami berarti dipastikan setuju dengan semua tata tertib syarat dan ketentuan yang berlaku.",
  "Sebelum meninggalkan toko, simpan kontak telepon WhatsApp Admin toko demi memudahkan koordinasi di lapangan jika ada hambatan.",
  "Didukung oleh komunitas petualang Gowa & Makassar. Bagikan momen camp seru Anda dengan menandai akun Instagram @tokosahabatadventure."
];

export const REVIEWS_DATA: Review[] = [
  {
    name: "Fila ilah",
    rating: 5,
    time: "2 tahun lalu",
    text: "Pelayanan oke, ramah dan ya sangat mempermudah ketika mencari peralatan outdoor saat perjalanan ke malino",
    avatarLetter: "F"
  },
  {
    name: "Hilda Dipanegara",
    rating: 5,
    time: "2 tahun lalu",
    text: "Pelayanan sangat memuaskan, rekomendasi buat pendaki budget pelajar 🤩",
    avatarLetter: "H"
  },
  {
    name: "Bara Bara",
    rating: 5,
    time: "Setahun lalu",
    text: "Pelayanan bagus, semua alat lengkap dlm kondisi bersih dan wangi siap pakai.",
    avatarLetter: "B"
  },
  {
    name: "Ardiansyah Gowa",
    rating: 5,
    time: "6 bulan lalu",
    text: "Sangat bersahabat sewanya. Adminnya asyik diajak konsultasi jalur pendakian Bawakaraeng.",
    avatarLetter: "A"
  },
  {
    name: "Risma Khairunnisah",
    rating: 5,
    time: "3 bulan lalu",
    text: "Tenda double layer kuat sekali pas badai semalam di Lembanna. Rekomendasi rental alat daki terbaik!",
    avatarLetter: "R"
  }
];

export const SHOP_INFO = {
  name: "DASH ADVENTURE",
  tagline: "Sewa Alat Outdoor Gowa Makassar",
  slogan: "Hike • Camp • Explore • Heal",
  phone: "0887-4353-73129",
  whatsappFormatted: "62887435373129", // Format Indonesia: 62 followed by numbers
  address: "Jl. Malino No.Km.51, Bontojai, Kec. Parangloe, Kabupaten Gowa, Sulawesi Selatan 92173",
  hours: "Buka 24 Jam",
  coordinates: "PMWM+P2 Bontokassi, Kabupaten Gowa, Sulawesi Selatan",
  rating: 5.0,
  reviewsCount: 11
};
