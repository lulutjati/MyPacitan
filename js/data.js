// ============================================================
// MyPacitan — Data Destinasi
// Seluruh konten situs dirender otomatis dari data ini.
// Untuk menambah destinasi baru, cukup tambah satu objek
// ke array DESTINATIONS — kartu, filter, pencarian, dan
// modal detail akan ter-update sendiri.
// Foto diambil dari arsip .WebLama/img agar tidak ada
// duplikasi file di repo.
// ============================================================

const IMG = ".WebLama/img/";

const DESTINATIONS = [
  {
    id: "klayar",
    name: "Pantai Klayar",
    cat: "Pantai",
    area: "Donorojo, Pacitan",
    rating: 4.8,
    img: IMG + "klayar.jpg",
    gallery: [IMG + "klayar1.jpg", IMG + "klayar2.png", IMG + "klayar3.jpg", IMG + "klayar4.jpg"],
    maps: "Pantai Klayar Pacitan",
    desc: "Ikon wisata Pacitan. Pantai Klayar terkenal dengan fenomena Seruling Samudra — semburan air laut dari celah karang yang berbunyi seperti seruling — serta formasi batu karang raksasa mirip Sphinx. Ombak besar Samudra Hindia berpadu dengan pasir putih dan deretan pohon kelapa membuat pantai ini selalu jadi favorit untuk berburu foto dan matahari terbenam.",
  },
  {
    id: "gong",
    name: "Goa Gong",
    cat: "Goa",
    area: "Punung, Pacitan",
    rating: 4.7,
    img: IMG + "gong.jpg",
    gallery: [IMG + "gong1.jpg", IMG + "gong2.jpeg", IMG + "gong3.jpg", IMG + "gong4.jpg"],
    maps: "Goa Gong Pacitan",
    desc: "Sering disebut sebagai goa terindah di Asia Tenggara. Di dalamnya terdapat ruang-ruang besar berisi stalaktit dan stalagmit berusia ratusan ribu tahun yang diterangi lampu warna-warni. Nama 'Gong' berasal dari batu di dalam goa yang berbunyi seperti gong saat dipukul. Jalur kunjungan sudah tertata dengan tangga dan pegangan, cocok untuk wisata keluarga.",
  },
  {
    id: "maron",
    name: "Sungai Maron",
    cat: "Sungai",
    area: "Pringkuku, Pacitan",
    rating: 4.6,
    img: IMG + "maron.jpg",
    gallery: [IMG + "maron1.jpg", IMG + "maron2.jpg", IMG + "maron3.jpg", IMG + "maron4.webp"],
    maps: "Sungai Maron Pacitan",
    desc: "Dijuluki 'Amazon-nya Pacitan'. Pengunjung diajak menyusuri sungai berair jernih kehijauan dengan perahu selama kurang lebih 45 menit, diapit hutan dan pepohonan kelapa yang rimbun di kedua sisi. Suasananya tenang dan teduh — cara terbaik menikmati Pacitan dari sudut yang berbeda.",
  },
  {
    id: "kasap",
    name: "Pantai Kasap",
    cat: "Pantai",
    area: "Pringkuku, Pacitan",
    rating: 4.6,
    img: IMG + "kasap.jpg",
    gallery: [IMG + "kasap1.jpeg", IMG + "kasap2.webp", IMG + "kasap3.jpg", IMG + "kasap4.jpg"],
    maps: "Pantai Kasap Pacitan",
    desc: "Sering disebut 'Raja Ampat mini' dari Pacitan. Dari atas bukit, terlihat gugusan pulau-pulau karang kecil yang tersebar di laut biru — pemandangan terbaik didapat dengan naik ke gardu pandang di bukitnya. Di bawah, pantainya berpasir putih dengan air yang relatif tenang untuk bermain air.",
  },
  {
    id: "soge",
    name: "Pantai Soge",
    cat: "Pantai",
    area: "Ngadirojo, Pacitan",
    rating: 4.5,
    img: IMG + "soge.jpg",
    gallery: [IMG + "soge1.jpg", IMG + "soge2.jpg", IMG + "soge3.jpg", IMG + "soge4.jpg"],
    maps: "Pantai Soge Pacitan",
    desc: "Pantai yang dilewati langsung oleh Jalur Lintas Selatan (JLS) — dari jalan raya, hamparan pasir dan lautnya langsung terlihat. Ikon Pantai Soge adalah jembatan lengkung yang membelah muara sungai, spot foto wajib bagi siapa pun yang melintas. Lokasinya mudah dijangkau sehingga cocok untuk persinggahan singkat yang berkesan.",
  },
  {
    id: "pangasan",
    name: "Pantai Pangasan",
    cat: "Pantai",
    area: "Kebonagung, Pacitan",
    rating: 4.5,
    img: IMG + "pangasan.jpg",
    gallery: [IMG + "pangasan1.jpg", IMG + "pangasan2.jpg", IMG + "pangasan3.jpeg", IMG + "pangasan4.jpg"],
    maps: "Pantai Pangasan Pacitan",
    desc: "Pantai unik tempat hamparan sawah hijau bertemu langsung dengan laut — tidak ada pasir, yang ada padang rumput dan sawah yang berakhir di bibir samudra, dengan sebuah bukit karang besar sebagai penanda. Waktu terbaik datang adalah sore hari, saat warna langit keemasan memantul di petak-petak sawah.",
  },
  {
    id: "tabuhan",
    name: "Goa Tabuhan",
    cat: "Goa",
    area: "Punung, Pacitan",
    rating: 4.4,
    img: IMG + "tabuhan.jpg",
    gallery: [],
    maps: "Goa Tabuhan Pacitan",
    desc: "Goa musikal dari Pacitan. Stalaktit dan stalagmit di dalam Goa Tabuhan dapat dipukul dan menghasilkan bunyi seperti gamelan — 'tabuhan' berarti pukulan. Pada masa lalu goa ini disebut sebagai tempat pertapaan, dan hingga kini pertunjukan tabuhan batu masih menjadi daya tarik utamanya.",
  },
  {
    id: "pidakan",
    name: "Pantai Pidakan",
    cat: "Pantai",
    area: "Jetak, Tulakan, Pacitan",
    rating: 4.4,
    img: IMG + "pidakan.jpg",
    gallery: [],
    maps: "Pantai Pidakan Pacitan",
    desc: "Pantai yang bibir pantainya bukan pasir, melainkan hamparan batu-batu kerikil putih alami. Pantai Pidakan masih relatif sepi dan asri, dengan barisan pohon kelapa dan warung-warung sederhana. Tempat yang pas untuk menikmati suara ombak dan deburan air di sela bebatuan tanpa keramaian.",
  },
  {
    id: "teleng",
    name: "Pantai Teleng Ria",
    cat: "Pantai",
    area: "Pacitan Kota",
    rating: 4.3,
    img: IMG + "teleng.jpg",
    gallery: [],
    maps: "Pantai Teleng Ria Pacitan",
    desc: "Pantai terdekat dari pusat kota Pacitan, hanya sekitar 3 km dari alun-alun. Garis pantainya panjang dengan ombak yang relatif lebih bersahabat, deretan warung seafood, dan pemandangan matahari terbenam yang jadi andalan warga lokal untuk menghabiskan sore.",
  },
  {
    id: "sentono",
    name: "Sentono Gentong",
    cat: "Bukit",
    area: "Dadapan, Pringkuku, Pacitan",
    rating: 4.5,
    img: IMG + "sentono.jpg",
    gallery: [],
    maps: "Sentono Gentong Pacitan",
    desc: "Spot dataran tinggi untuk melihat Pacitan dari atas: teluk, kota, dan barisan perbukitan terlihat dalam satu panorama. Sentono Gentong juga dikenal sebagai lokasi landasan paralayang dan tempat favorit menikmati matahari terbit maupun terbenam dari ketinggian.",
  },
];

const TESTIMONIALS = [
  {
    text: "Seruling Samudra di Pantai Klayar itu pengalaman yang tidak ada duanya. Semburan airnya bisa setinggi belasan meter — basah-basahan tapi seru!",
    name: "Rina Amelia",
    from: "Surabaya",
    img: IMG + "orang1.jpg",
  },
  {
    text: "Sungai Maron benar-benar seperti masuk ke hutan Amazon versi Jawa. Airnya jernih, perahunya santai, pemandangannya hijau semua.",
    name: "Budi Santoso",
    from: "Yogyakarta",
    img: IMG + "orang2.jpg",
  },
  {
    text: "Goa Gong luar biasa indah. Pencahayaan di dalam goanya membuat stalaktitnya terlihat seperti kristal. Wajib masuk daftar kunjungan kalau ke Pacitan.",
    name: "Sarah Wijaya",
    from: "Jakarta",
    img: IMG + "orang3.jpg",
  },
];

const HERO_SLIDES = [
  { img: IMG + "klayar.jpg", label: "Pantai Klayar" },
  { img: IMG + "pacitan.jpg", label: "Teluk Pacitan" },
  { img: IMG + "kasap.jpg", label: "Pantai Kasap" },
  { img: IMG + "maron.jpg", label: "Sungai Maron" },
];
