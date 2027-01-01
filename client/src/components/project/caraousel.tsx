"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Slide } from "@/lib/data";

export default function Carousel({
  slides,
  delay = 4000,
}: {
  slides: Slide[];
  delay?: number;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const startX = useRef<number | null>(null);
  const swiped = useRef(false);
  const n = slides.length;
  const go = (i: number) => setActive((i + n) % n);

  // timer di-reset tiap slide berganti, jadi geser manual tidak "tabrakan"
  useEffect(() => {
    if (paused || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), delay);
    return () => clearTimeout(t);
  }, [active, paused, n, delay]);

  if (n === 0) return null;

  const arrow =
    "grid size-10 place-items-center rounded-full border border-slate-200 text-[#17262b] cursor-pointer hover:-translate-y-0.5 hover:bg-[#e8f0f1] dark:hover:bg-black/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2f6f7e]";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Galeri project"
      onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(active - 1);
        if (e.key === "ArrowRight") go(active + 1);
      }}
    >
      <div
        className="relative aspect-[16/11] touch-pan-y select-none overflow-hidden sm:aspect-[16/7]"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          swiped.current = false;
        }}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          if (Math.abs(dx) > 40) {
            swiped.current = true;
            go(active + (dx < 0 ? 1 : -1));
          }
        }}
      >
        {slides.map((s, i) => {
          let d = (i - active + n) % n;
          if (d > n / 2) d -= n;
          return (
            <button
              key={i}
              type="button"
              tabIndex={-1}
              aria-hidden={d !== 0}
              aria-label={s.title}
              onClick={() => !swiped.current && go(i)}
              style={{
                transform: `translateX(calc(-50% + ${d * 105}%)) scale(${d === 0 ? 1 : 0.88})`,
              }}
              className={`absolute left-1/2 top-0 h-full w-[78%] overflow-hidden rounded-2xl bg-slate-200 transition-all duration-500 motion-reduce:transition-none sm:w-[64%] ${
                d === 0
                  ? "z-10 shadow-xl shadow-slate-900/20"
                  : Math.abs(d) === 1
                    ? "opacity-50"
                    : "pointer-events-none opacity-0"
              }`}
            >
              <img
                src={s.image}
                alt={s.title}
                draggable={false}
                className="size-full object-cover"
              />
            </button>
          );
        })}
      </div>

      {n > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            className={arrow}
            onClick={() => go(active - 1)}
            aria-label="Sebelumnya"
          >
            <ChevronLeft className="dark:text-white" size={18} />
          </button>
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Ke gambar ${i + 1}`}
                aria-current={i === active}
                className={`h-2.5 rounded-full transition-all ${i === active ? "w-7 bg-[#2f6f7e]" : "w-2.5 bg-slate-300"}`}
              />
            ))}
          </div>
          <button
            type="button"
            className={arrow}
            onClick={() => go(active + 1)}
            aria-label="Berikutnya"
          >
            <ChevronRight className="dark:text-white" size={18} />
          </button>
        </div>
      )}

      {/* semua deskripsi ditumpuk supaya tinggi halaman tidak lompat */}
      <div className="mx-auto mt-6 grid max-w-xl text-center">
        {slides.map((s, i) => (
          <div
            key={i}
            aria-hidden={i !== active}
            className={`col-start-1 row-start-1 transition-opacity duration-500 ${i === active ? "opacity-100" : "invisible opacity-0"}`}
          >
            <h2 className="text-lg font-bold text-[#17262b] dark:text-neutral-300">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-slate-600 dark:text-neutral-300">
              {s.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
