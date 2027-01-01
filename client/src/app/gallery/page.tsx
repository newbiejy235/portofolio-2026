"use client";
import Caraousel from "@/components/caraousel";
import Gallery from "@/components/gallery";
import Hero from "@/components/hero";
import Navigation from "@/components/navigation";
import React from "react";

const GalleryPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 ">
      <div className="w-full max-w-[700px] border border-black/20 dark:border-white/15 text-black dark:text-[#ededed] bg-white dark:bg-[#141414]">
        <Hero />
        <div className="my-4">
          <Navigation />
        </div>
        <Caraousel />
        <Gallery />
      </div>
    </div>
  );
};

export default GalleryPage;
