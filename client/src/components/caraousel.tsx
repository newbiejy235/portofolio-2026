"use client";

import api from "@/lib/api";
import { useEffect, useState } from "react";

type Slide = {
  caraousel_id: number;
  image_url: string;
  publicId: string;
  title: string;
};

const DELAY = 3000; // jeda geser otomatis (ms)

const Caraousel = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [active, setActive] = useState(0); // index gambar tengah
  const [status, setStatus] = useState<"loading" | "error" | "ready">("loading");
  const total = slides.length;

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await api.get("/caraousel");
        setSlides(response.data.data);
        setStatus("ready");
      } catch (error) {
        console.error(error);
        setStatus("error");
      }
    };
    getData();
  }, []);

  // `active` jadi dependency supaya timer diulang setelah titik diklik
  useEffect(() => {
    if (total < 2) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % total), DELAY);
    return () => clearTimeout(timer);
  }, [active, total]);

  // posisi relatif terhadap tengah: ..., -2, -1, 0, 1, 2, ...
  const getOffset = (index: number) => {
    let offset = (index - active + total) % total;
    if (offset > total / 2) offset -= total;
    return offset;
  };

  const move = (step: number) => setActive((i) => (i + step + total) % total);

  if (status !== "ready" || total === 0) {
    return (
      <p className="py-10 text-center text-sm opacity-60">
        {status === "loading" && "Memuat gambar..."}
        {status === "error" && "Gagal memuat gambar. Coba muat ulang halaman."}
        {status === "ready" && "Belum ada gambar."}
      </p>
    );
  }

  return (
    <section aria-label="Galeri" className="w-full overflow-hidden py-4">
      {/* tinggi area mengikuti lebar, jadi tetap pas di mobile */}
      <div className="relative w-full aspect-[3/1]">
        {slides.map((slide, index) => {
          const offset = getOffset(index);
          const isCenter = offset === 0;
          const isVisible = Math.abs(offset) <= 1;

          return (
            <div
              key={slide.caraousel_id}
              aria-hidden={!isVisible}
              className="absolute left-1/2 top-0 flex h-[85%] w-[31%] items-center justify-center transition-all duration-700 ease-in-out motion-reduce:transition-none"
              style={{
                transform: `translate(calc(-50% + ${offset * 108}%), ${isCenter ? "0%" : "14%"})`,
                opacity: isCenter ? 1 : isVisible ? 0.5 : 0,
                zIndex: isCenter ? 10 : 0,
              }}
            >
              <img
                src={slide.image_url}
                alt={slide.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          );
        })}
      </div>

      {/* 3 titik: sebelumnya, sekarang (naik), berikutnya */}
      <div className="mt-3 flex h-7 items-start justify-center">
        {[-1, 0, 1].map((step) => (
          <button
            key={step}
            type="button"
            onClick={() => move(step)}
            aria-label={
              step < 0 ? "Gambar sebelumnya" : step > 0 ? "Gambar berikutnya" : "Gambar saat ini"
            }
            aria-current={step === 0}
            className={`group cursor-pointer px-1 py-1 ${step === 0 ? "" : "translate-y-2"}`}
          >
            <span className="block size-3 rounded-full bg-[#5c5552] transition-transform group-hover:scale-125 dark:bg-[#ededed]" />
          </button>
        ))}
      </div>
    </section>
  );
};

export default Caraousel;