import Hero from "@/components/hero";
import Navigation from "@/components/navigation";
import ProjectCard from "@/components/project/card";
import NewCard, { type ProjectCardData } from "@/components/project/newCard";
import React from "react";

const ProjectPage = () => {
  const projects: ProjectCardData[] = [
    {
      image: "/project-image/Screenshot 2026-12-26 140227.png",
      title: "indoSwalayan",
      description:
        "IndoSwalayan is a Point of Sale (POS) application designed to help UMKM/MSMEs manage sales transactions and inventory digitally.",
      genre: ["Busines", "UMKM", "POS"],
      github: "https://github.com/newbiejy235/indoSwalayan",
      web: "https://indo-swalayan-f54b.vercel.app/",
    },
    {
      image: "/project-image/Screenshot 2026-12-26 140236.png",
      title: "Kompas`Desa",
      description:
        "Kompas`Desa is a website-based digital platform that serves as a 'bridge' between local farmers and buyers—whether individuals, restaurants, or wholesale purchasers.Through Kompas`Desa, buyers can source fresh produce directly from farmers, negotiate terms, and purchase harvests at prices that are fairer for both parties.",
      genre: ["Busines", "UMKM", "Marketplace", "Comodities"],

      github: "https://github.com/newbiejy235/starbhak-kompas-desa",
      web: "https://www.kompasdesa.site/kompas-desa",
    },
    {
      image: "/project-image/Screenshot 2026-12-26 140244.png",
      title: "KerjaKu.",
      description:
        "Kerjaku merupakan aplikasi Human Resource Management System (HRMS) untuk mengelola data karyawan, absensi berbasis QR Code dan GPS, jadwal shift, pengajuan, serta penggajian secara terintegrasi dan efisien.",
      genre: ["Busines", "UMKM", "HRMS"],

      github: "https://github.com/newbiejy235/HRMS_kerjaku",
      web: "https://hrms-kerjaku.vercel.app",
    },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 ">
      <div className="w-full max-w-[700px] h-full border border-black/20 dark:border-white/15 text-black dark:text-[#ededed] bg-white dark:bg-[#141414]">
        <Hero />
        <div className="my-4">
          <Navigation />
        </div>

        <div className="grid grid-cols-2 items-center justify-center gap-5 mx-5">
          {projects.map((p) => (
            <NewCard key={p.title} data={p} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
