"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Cormorant_Garamond, Inter, Pinyon_Script } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["100", "400", "500", "600"] });
const pinyon = Pinyon_Script({ subsets: ["latin"], weight: "400" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: "400" });

const FORMSPREE_URL = "https://formspree.io/f/mpprogwn";
const H = 814;
const LAYOUT = {
  desktop: {
    W: 1044, paperX: 87, paperW: 869, x: 166, fold: 158, pocket: 166,
    inputX: 158, inputW: 270, inputH: 35, stampX: 818, sealX: 750,
    zoom: { message: { x: 522, y: 223, z: 1.4 }, email: { x: 293, y: 612, z: 2 } },
  },
  mobile: {
    W: 600, paperX: 30, paperW: 540, x: 60, fold: 90, pocket: 80,
    inputX: 56, inputW: 330, inputH: 48, stampX: 468, sealX: 420,
    zoom: { message: { x: 300, y: 223, z: 1.15 }, email: { x: 221, y: 619, z: 1.5 } },
  },
};
const move = "transition-all duration-700 ease-in-out motion-reduce:transition-none";
const box = "border border-black/35 bg-[#d9d9d9]/15 outline-[#5e3e28]";

type Props = {
  recipient?: string;
  /** Isi sendiri, contoh: "/images/prangko.png" */
  stampSrc?: string;
  /** Opsional: gambar wax seal */
  sealSrc?: string;
};

export default function ContactEnvelope({
  recipient = "Busines@gmail.com",
  stampSrc ="/f3c3b8743aff5fbeffa1f1aa95c0b794.png",
  sealSrc,
}: Props) {
  const wrapper = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const [date, setDate] = useState("");
  const [inView, setInView] = useState(false);
  const [focus, setFocus] = useState<"message" | "email" | null>(null);

  // diisi di client supaya tidak hydration mismatch
  useEffect(() => {
    const now = new Date();
    setDate(now.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }).toLowerCase());
  }, []);

  // buka kalau >= 60% terlihat, tutup kalau < 30%
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.6) setInView(true);
        else if (e.intersectionRatio < 0.3) setInView(false);
      },
      { threshold: [0, 0.3, 0.6] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const mobile = width < 480;
  const L = mobile ? LAYOUT.mobile : LAYOUT.desktop;
  const W = L.W;
  const scale = width / W;
  const open = inView || focus !== null;
  const zoom = focus ? L.zoom[focus] : { x: W / 2, y: H / 2, z: 1 };
  const clamp = (v: number, min: number) => Math.min(0, Math.max(min, v));
  const tx = clamp(W / 2 - zoom.x * zoom.z, W * (1 - zoom.z));
  const ty = clamp(H / 2 - zoom.y * zoom.z, H * (1 - zoom.z));

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const observer = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    (document.activeElement as HTMLElement | null)?.blur();
    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error(`Formspree ${res.status}`);
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div ref={wrapper} className="relative mx-auto w-full max-w-[600px] overflow-clip" style={{ aspectRatio: `${W} / ${H}` }}>
      <form
        onSubmit={handleSubmit}
        className={`${inter.className} absolute left-0 top-0 origin-top-left`}
        style={{ width: W, height: H, transform: `scale(${scale})` }}
      >
        <div
          className={`absolute left-0 top-0 origin-top-left ${move}`}
          style={{ width: W, height: H, transform: `translate(${tx}px, ${ty}px) scale(${zoom.z})` }}
          onFocus={(e) => {
            const name = (e.target as HTMLInputElement).name;
            if (name === "message" || name === "email") setFocus(name);
          }}
          onBlur={() => setFocus(null)}
        >
        {/* amplop belakang */}
        <div
          className={`absolute inset-x-0 top-[28px] h-[786px] bg-[#afb28a] ${move}`}
          style={{
            clipPath: open
              ? "polygon(50% 6px, 100% 106px, 100% 100%, 0 100%, 0 106px)"
              : "polygon(50% 288px, 100% 288px, 100% 100%, 0 100%, 0 288px)",
            transitionDelay: "350ms",
          }}
        />

        {/* kertas + isinya, naik turun bareng */}
        <div
          className={`absolute inset-0 ${move}`}
          style={{ transform: `translateY(${open ? 0 : 430}px)`, transitionDelay: open ? "450ms" : "0ms" }}
        >
          <div className="absolute top-0 h-full bg-[#f3e7ca]" style={{ left: L.paperX, width: L.paperW }} />
          <label htmlFor="description" className={`${pinyon.className} absolute top-[58px] text-[40px] tracking-[0.1em] text-[#5e3e28]`} style={{ left: L.x }}>
            Description
          </label>
          <p className="absolute top-[82px] font-medium tracking-[0.1em] text-[#5e3e28]" style={{ right: L.x, fontSize: mobile ? 20 : 15 }}>{date}</p>
          <textarea id="description" name="message" required className={`${box} absolute top-[148px] h-[150px] resize-none p-3 text-[#5e3e28]`} style={{ left: L.x, width: W - L.x * 2, fontSize: mobile ? 26 : 18 }} />
          <p role="status" className="absolute top-[312px] text-[22px] font-medium text-[#5e3e28]" style={{ left: L.x }}>
            {status === "success" && "Pesan terkirim, makasih!"}
            {status === "error" && "Gagal mengirim, coba lagi ya."}
          </p>
        </div>

        {/* lipatan samping */}
        <div className="absolute left-0 top-[316px] h-[292px] rounded-br-[80px] rounded-tr-[50px] bg-[#979975]" style={{ width: L.fold }} />
        <div className="absolute right-0 top-[316px] h-[292px] rounded-bl-[80px] rounded-tl-[50px] bg-[#979975]" style={{ width: L.fold }} />
        {/* kantong depan */}
        <div className="absolute inset-x-0 top-[426px] h-[388px] bg-[#b2b993]" style={{ clipPath: `polygon(${L.pocket}px 0, ${W - L.pocket}px 0, 100% 75px, 100% 100%, 0 100%, 0 75px)` }} />
        {/* tutup amplop */}
        <div
          className={`pointer-events-none absolute inset-x-0 top-[316px] h-[270px] origin-top bg-[#a3a77f] [clip-path:polygon(0_0,100%_0,50%_100%)] ${move}`}
          style={{ transform: `scaleY(${open ? 0 : 1})`, transitionDelay: open ? "0ms" : "750ms" }}
        />

        <label htmlFor="from" className={`${cormorant.className} absolute top-[550px] text-[36px] tracking-[0.1em] text-black`} style={{ left: L.inputX + 6 }}>
          From :
        </label>
        <input id="from" name="email" type="email" required placeholder="example@gmail.com" className={`${box} absolute top-[595px] px-1.5 tracking-[0.05em] text-black`} style={{ left: L.inputX, width: L.inputW, height: L.inputH, fontSize: mobile ? 26 : 16 }} />
        <p className={`${cormorant.className} absolute top-[675px] text-[36px] tracking-[0.1em] text-black`} style={{ left: L.inputX }}>To :</p>
        <p className="absolute top-[724px] tracking-[0.05em] text-black" style={{ left: L.inputX + 6, fontSize: mobile ? 22 : 16 }}>{recipient}</p>

        {/* template prangko */}
        <div className="absolute top-[576px] h-[113px] w-[96px] -rotate-[7.62deg]" style={{ left: L.stampX }}>
          {stampSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={stampSrc} alt="Prangko" className="size-full object-cover" />
          ) : (
            <div className="flex size-full items-center justify-center border-4 border-dotted border-[#f3e7ca] bg-[#d8d3b4] text-[12px] text-[#5e3e28]">
              prangko
            </div>
          )}
        </div>

        {/* wax seal = tombol kirim */}
        <button type="submit" onMouseDown={(e) => e.preventDefault()} disabled={status === "sending"} className="disabled:opacity-60 absolute top-[616px] size-[114px] cursor-pointer transition hover:scale-105" style={{ left: L.sealX }}>
          {sealSrc ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={sealSrc} alt="" className="absolute inset-0 size-full object-contain" />
          ) : (
            <span className="absolute inset-0 rounded-full border-[10px] border-[#7a433c] bg-[#8d5248] shadow-md" />
          )}
          <span className="relative block text-[16px] font-semibold leading-[19px] tracking-[0.06em] text-[#f5bd9e] [text-shadow:0_1px_1px_#3b141a]">
            {status === "sending" ? "sending..." : <>get in<br />touch</>}
          </span>
        </button>
        </div>
      </form>
    </div>
  );
}