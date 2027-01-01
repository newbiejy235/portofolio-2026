"use client";

import api from "@/lib/api";
import {
  FastForward,
  Pause,
  Play,
  Rewind,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

const font = Plus_Jakarta_Sans({ subsets: ["latin"] });

type Item = {
  galerry_id: number;
  type: "image" | "video";
  gallery_url: string;
  title: string;
  description: string;
};

const iconBtn =
  "grid size-9 place-items-center rounded-full bg-[#ece8f3] text-[#4f4568] shadow-[0_3px_0_#cfc7de] transition active:translate-y-[3px] active:shadow-none cursor-pointer";

/* ---------- popup dasar (Esc otomatis menutup) ---------- */
function Modal({
  label,
  onClose,
  className,
  children,
}: {
  label: string;
  onClose: () => void;
  className: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!ref.current?.open) ref.current?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`${font.className} m-auto backdrop:bg-black/70 backdrop:backdrop-blur-sm ${className}`}
    >
      {children}
    </dialog>
  );
}

/* ---------- viewer gambar: scroll, cubit, klik ganda, geser ---------- */
function ImageViewer({ item, onClose }: { item: Item; onClose: () => void }) {
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const areaRef = useRef<HTMLDivElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());

  const zoom = (factor: number) =>
    setView((v) => {
      const scale = Math.min(5, Math.max(1, v.scale * factor));
      const ratio = scale / v.scale;
      return scale === 1
        ? { scale, x: 0, y: 0 }
        : { scale, x: v.x * ratio, y: v.y * ratio };
    });

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      zoom(e.deltaY < 0 ? 1.12 : 1 / 1.12);
    };
    area.addEventListener("wheel", onWheel, { passive: false });
    return () => area.removeEventListener("wheel", onWheel);
  }, []);

  const onMove = (e: PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    const next = { x: e.clientX, y: e.clientY };
    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, next);

    if (other) {
      // cubit dua jari
      const before = Math.hypot(prev.x - other.x, prev.y - other.y);
      if (before) zoom(Math.hypot(next.x - other.x, next.y - other.y) / before);
    } else {
      setView((v) =>
        v.scale === 1
          ? v
          : { ...v, x: v.x + next.x - prev.x, y: v.y + next.y - prev.y },
      );
    }
  };

  const release = (e: PointerEvent) => pointers.current.delete(e.pointerId);

  return (
    <Modal
      label={item.title}
      onClose={onClose}
      className="h-dvh max-h-none w-screen max-w-none bg-transparent"
    >
      <div
        ref={areaRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        }}
        onPointerMove={onMove}
        onPointerUp={release}
        onPointerCancel={release}
        onDoubleClick={() => zoom(view.scale > 1 ? 0 : 2.5)}
        className="flex h-full w-full touch-none select-none items-center justify-center overflow-hidden p-6"
      >
        <img
          src={item.gallery_url}
          alt={item.title}
          draggable={false}
          className={`max-h-full max-w-full object-contain ${view.scale > 1 ? "cursor-grab" : "cursor-zoom-in"}`}
          style={{
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
        />
      </div>

      <div className="fixed bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-full bg-white/95 px-4 py-2 text-sm text-[#3f3a36] shadow-xl">
        <button
          className={iconBtn}
          onClick={() => zoom(1 / 1.3)}
          aria-label="Perkecil"
        >
          <ZoomOut size={16} />
        </button>
        <span className="w-12 text-center tabular-nums">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          className={iconBtn}
          onClick={() => zoom(1.3)}
          aria-label="Perbesar"
        >
          <ZoomIn size={16} />
        </button>
        <button className={iconBtn} onClick={() => zoom(0)} aria-label="Reset">
          <RotateCcw size={16} />
        </button>
        <button className={iconBtn} onClick={onClose} aria-label="Tutup">
          <X size={16} />
        </button>
      </div>
    </Modal>
  );
}

/* ---------- video + kontrol ---------- */
const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

function VideoPlayer({ item }: { item: Item }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // tampilkan kontrol dan batalkan jadwal sembunyi
  const hold = () => {
    clearTimeout(timer.current);
    setShow(true);
  };

  // tampilkan, lalu sembunyikan lagi (HP diberi waktu lebih lama)
  const reveal = (e: PointerEvent) => {
    hold();
    timer.current = setTimeout(
      () => setShow(false),
      e.pointerType === "touch" ? 3000 : 1000,
    );
  };

  useEffect(() => () => clearTimeout(timer.current), []);

  // Cloudinary bisa membuat thumbnail video cukup dengan ganti ekstensi
  const poster = item.gallery_url.includes("res.cloudinary.com")
    ? item.gallery_url.replace(/\.\w+$/, ".jpg")
    : undefined;

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) video.play().catch(console.error);
    else video.pause();
  };

  const seek = (to: number) => {
    const video = ref.current;
    if (!video || !Number.isFinite(video.duration)) return;
    video.currentTime = Math.min(video.duration, Math.max(0, to));
    setTime(video.currentTime);
  };

  const skip = (sec: number) => seek((ref.current?.currentTime ?? 0) + sec);

  return (
    <div
      onPointerMove={reveal}
      onPointerDown={reveal}
      onPointerLeave={reveal}
      className="relative aspect-square w-full overflow-hidden rounded-lg bg-black"
    >
      <video
        ref={ref}
        src={item.gallery_url}
        poster={poster}
        preload="metadata"
        playsInline
        onClick={toggle}
        onPlay={(e) => {
          // hanya satu video yang berputar
          document
            .querySelectorAll("video")
            .forEach((v) => v !== e.currentTarget && v.pause());
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onDurationChange={(e) => setDuration(e.currentTarget.duration)}
        className="h-full w-full cursor-pointer object-contain"
      />
      <div
        // selama kursor diam di atas kontrol, jangan disembunyikan
        onPointerEnter={hold}
        onPointerMove={(e) => {
          e.stopPropagation();
          hold();
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          hold();
        }}
        onPointerUp={(e) => e.pointerType === "touch" && reveal(e)}
        onPointerLeave={reveal}
        className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-3 pb-3 pt-8 text-white transition-opacity duration-300 has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:opacity-100 ${
          show ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={time}
          onChange={(e) => seek(Number(e.target.value))}
          aria-label="Posisi video"
          className="block w-full cursor-pointer accent-[#b7a6dc]"
        />
        <div className="flex justify-between text-[11px] tabular-nums">
          <span>{clock(time)}</span>
          <span>{clock(duration)}</span>
        </div>
        <div className="mt-1 flex justify-center gap-5">
          <button
            className={iconBtn}
            onClick={() => skip(-10)}
            aria-label="Mundur 10 detik"
          >
            <Rewind size={16} />
          </button>
          <button
            className={iconBtn}
            onClick={toggle}
            aria-label={playing ? "Jeda" : "Putar"}
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            className={iconBtn}
            onClick={() => skip(10)}
            aria-label="Maju 10 detik"
          >
            <FastForward size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- galeri ---------- */
const Gallery = () => {
  const [items, setItems] = useState<Item[]>([]);
  const [message, setMessage] = useState("Memuat galeri...");
  const [image, setImage] = useState<Item | null>(null);
  const [detail, setDetail] = useState<Item | null>(null);

  useEffect(() => {
    const getData = async () => {
      try {
        const response = await api.get("/gallery");
        setItems(response.data.data);
        setMessage(
          response.data.data.length ? "" : "Belum ada foto atau video.",
        );
      } catch (error) {
        console.error(error);
        setMessage("Gagal memuat galeri. Coba muat ulang halaman.");
      }
    };
    getData();
  }, []);

  if (message)
    return <p className="py-10 text-center text-sm opacity-60">{message}</p>;

  return (
    <section
      className={`${font.className} grid gap-7 px-5 pb-8 pt-4 sm:grid-cols-2`}
    >
      {items.map((item) => (
        <article
          key={item.galerry_id}
          className="flex flex-col rounded-2xl border border-[#e8e2da] bg-[#fbf9f6] p-3 text-[#3f3a36] shadow-[0_6px_0_#d8d1c7,0_20px_30px_-10px_rgba(60,48,40,0.4)] transition-transform hover:-translate-y-1 motion-reduce:transition-none dark:border-white/10 dark:bg-[#242220] dark:text-[#eeeae5] dark:shadow-[0_6px_0_#121110,0_20px_30px_-10px_rgba(0,0,0,0.8)]"
        >
          <div className="relative">
            <h3 className="pointer-events-none absolute left-2 top-2 z-10 max-w-[calc(100%-1rem)] truncate rounded-full bg-black/65 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
              {item.title}
            </h3>
            {item.type === "image" ? (
              <button
                onClick={() => setImage(item)}
                className="block w-full cursor-zoom-in"
              >
                <img
                  src={item.gallery_url}
                  alt={item.title}
                  className="aspect-square w-full rounded-lg object-cover"
                />
              </button>
            ) : (
              <VideoPlayer item={item} />
            )}
          </div>

          <button
            onClick={() => setDetail(item)}
            className="mt-3 cursor-pointer text-left"
          >
            <span className="line-clamp-2 min-h-[2lh] text-sm leading-relaxed">
              {item.description}
            </span>
          </button>
        </article>
      ))}

      {image && <ImageViewer item={image} onClose={() => setImage(null)} />}

      {detail && (
        <Modal
          label={detail.title}
          onClose={() => setDetail(null)}
          className="max-h-[80dvh] w-[min(92vw,28rem)] overflow-y-auto rounded-2xl bg-[#fbf9f6] text-[#3f3a36] shadow-2xl dark:bg-[#242220] dark:text-[#eeeae5]"
        >
          <div className="p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-bold">{detail.title}</h3>
              <button
                className={`${iconBtn} shrink-0`}
                onClick={() => setDetail(null)}
                aria-label="Tutup"
              >
                <X size={16} />
              </button>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-7">
              {detail.description}
            </p>
          </div>
        </Modal>
      )}
    </section>
  );
};

export default Gallery;
