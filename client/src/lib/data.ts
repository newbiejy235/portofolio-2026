export type Slide = { image: string; title: string; description: string };

export type Project = {
  slug: string;
  title: string;
  image: string;
  description: string;
  genre: string[];
  github: string;
  web: string;
  owner: { name: string; avatar: string };
  slides: Slide[];
};

export const projects: Project[] = [
  {
    slug: "indoswalayan",
    title: "indoSwalayan",
    image: "/project-image/Screenshot 2026-12-26 140227.png",
    description:
      "IndoSwalayan is a Point of Sale (POS) application designed to help UMKM/MSMEs manage sales transactions and inventory digitally.",
    genre: ["Busines", "UMKM", "POS"],
    github: "https://github.com/newbiejy235/indoSwalayan",
    web: "https://indo-swalayan-f54b.vercel.app/",
    owner: { name: "indoSwalayan", avatar: "/logo/indoSwalayan2.png" },
    slides: [
      {
        image: "/project-image/Screenshot 2026-12-26 140227.png",
        title: "Tampilan utama",
        description:
          "Aplikasi POS untuk mengelola transaksi penjualan dan inventaris UMKM secara digital.",
      },
    ],
  },
  {
    slug: "kompas-desa",
    title: "Kompas`Desa",
    image: "/project-image/Screenshot 2026-12-26 140236.png",
    description:
      "Kompas`Desa is a website-based digital platform that serves as a 'bridge' between local farmers and buyers—whether individuals, restaurants, or wholesale purchasers.Through Kompas`Desa, buyers can source fresh produce directly from farmers, negotiate terms, and purchase harvests at prices that are fairer for both parties.",
    genre: ["Busines", "UMKM", "Marketplace", "Comodities"],
    github: "https://github.com/newbiejy235/starbhak-kompas-desa",
    web: "https://www.kompasdesa.site/kompas-desa",
    owner: {
      name: "Kompas`Desa",
      avatar: "/project-image/Screenshot 2026-12-26 140236.png",
    },
    slides: [
      {
        image: "/project-image/Screenshot 2026-12-26 140236.png",
        title: "Tampilan utama",
        description:
          "Platform digital yang menjembatani petani lokal dengan pembeli secara langsung.",
      },
    ],
  },
  {
    slug: "kerjaku",
    title: "KerjaKu.",
    image: "/project-image/Screenshot 2026-12-26 140244.png",
    description:
      "Kerjaku merupakan aplikasi Human Resource Management System (HRMS) untuk mengelola data karyawan, absensi berbasis QR Code dan GPS, jadwal shift, pengajuan, serta penggajian secara terintegrasi dan efisien.",
    genre: ["Busines", "UMKM", "HRMS"],
    github: "https://github.com/newbiejy235/HRMS_kerjaku",
    web: "https://hrms-kerjaku.vercel.app",
    owner: { name: "KerjaKu.", avatar: "/logo/kerjaku-logo.png" },
    slides: [
      {
        image: "/project-image/Screenshot 2026-12-26 140244.png",
        title: "Tampilan utama",
        description:
          "Sistem HRMS terintegrasi untuk data karyawan, absensi QR Code dan GPS, shift, pengajuan, serta penggajian.",
      },
    ],
  },
];
