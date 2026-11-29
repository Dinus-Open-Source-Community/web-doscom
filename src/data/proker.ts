export interface ProkerItem {
  id: string;
  code: string;
  name: string;
  category: string;
  number: string;
  schedule: string;
  location: string;
  tagline: string;
  description: string;
  stats: { label: string; value: string }[];
  highlights: string[];
  image: string;
}

export const prokerData: ProkerItem[] = [
  {
    id: "dst",
    code: "DST",
    name: "Doscom Sharing Time",
    category: "Sharing & Workshop",
    number: "01",
    schedule: "Rutin Bulanan",
    location: "Camp Doscom & Hybrid Live",
    tagline:
      "Wadah bertukar wawasan seputar teknologi, tools, dan budaya open source",
    description:
      "Doscom Sharing Time (DST) adalah ruang santai namun berbobot bagi anggota maupun publik untuk mengeksplorasi tren teknologi terkini, tips programming praktis, DevOps, hingga UI/UX design langsung dari praktisi dan penggiat komunitas.",
    stats: [
      { label: "Total Edisi", value: "45+" },
      { label: "Peserta / Sesi", value: "70+" },
      { label: "Topik Terbahas", value: "100+" },
    ],
    highlights: [
      "Diskusi Interaktif & Hands-on Coding",
      "Speaker dari Praktisi Industri & Alumni",
      "Materi Open Source & Tools Terkini",
      "Gratis dan Terbuka untuk Umum",
    ],
    image: "/images/portfolio-novaworks.jpg",
  },
  {
    id: "oots",
    code: "OOTS",
    name: "Opensource On The School",
    category: "Community Outreach",
    number: "02",
    schedule: "Setiap Semester",
    location: "SMA / SMK Se-Jawa Tengah",
    tagline:
      "Memperkenalkan kebebasan teknologi dan sistem operasi Linux ke sekolah-sekolah",
    description:
      "Opensource On The School (OOTS) merupakan misi pengabdian komunitas ke sekolah menengah untuk mengenalkan sistem operasi Linux, filosofi open source software (FOSS), serta literasi digital produktif kepada siswa dan guru sejak dini.",
    stats: [
      { label: "Sekolah Terjangkau", value: "30+" },
      { label: "Siswa Teredukasi", value: "2.500+" },
      { label: "Kota / Kabupaten", value: "10+" },
    ],
    highlights: [
      "Instalasi & Pengenalan Linux OS",
      "Workshop Pemrograman Dasar",
      "Edukasi Etika Digital & Software Bebas",
      "Doorprize & Souvenir Komunitas",
    ],
    image: "/images/portfolio-pixelcraft.jpg",
  },
  {
    id: "du",
    code: "DU",
    name: "Doscom University",
    category: "Bootcamp & Mentorship",
    number: "03",
    schedule: "Program Intensif Tahunan",
    location: "Laboratorium Komputer UDINUS",
    tagline:
      "Inkubasi skill intensif mencetak talenta engineer dan desainer handal",
    description:
      "Doscom University (DU) adalah inkubasi bootcamp internal berstruktur kurikulum mendalam. Peserta dibimbing intensif oleh mentor senior di bidang Web Development, Mobile Development, DevOps, dan UI/UX untuk menyelesaikan proyek riil.",
    stats: [
      { label: "Track Spesialisasi", value: "4 Track" },
      { label: "Minggu Intensif", value: "8 Minggu" },
      { label: "Tingkat Kelulusan", value: "92%" },
    ],
    highlights: [
      "Kurikulum Berbasis Standar Industri",
      "Mentorship 1-on-1 Bersama Senior",
      "Mini Project Portofolio Riil",
      "Sertifikasi Kelulusan Resmi",
    ],
    image: "/images/portfolio-visionary.jpg",
  },
  {
    id: "rp",
    code: "RP",
    name: "Release Party",
    category: "Flagship Event & Expo",
    number: "04",
    schedule: "Puncak Acara Tahunan",
    location: "Auditorium & Expo Hall UDINUS",
    tagline:
      "Pesta rilis akbar karya open source bersama ratusan tech enthusiast",
    description:
      "Release Party (RP) adalah hajatan teknologi terbesar Doscom untuk merayakan peluncuran versi terbaru karya inovasi komunitas (seperti distro TeaLinuxOS) yang dibalut dengan seminar nasional teknologi, exhibition booth, dan tech talks inspiratif.",
    stats: [
      { label: "Peserta Hadir", value: "1.000+" },
      { label: "Speaker Nasional", value: "6+ Tokoh" },
      { label: "Partner & Sponsor", value: "25+" },
    ],
    highlights: [
      "Peluncuran Resmi Versi TeaLinuxOS Baru",
      "Seminar Nasional Keynote Speaker Terkemuka",
      "Pameran Karya & Komunitas Teknologi",
      "Networking Terbesar Mahasiswa & Developer",
    ],
    image: "/images/showcase-workspace.jpg",
  },
];
