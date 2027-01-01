"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type CarouselImage = {
  src: string;
  title: string;
  description?: string;
};

type ConcaveCarouselProps = {
  images: CarouselImage[];
  autoplay?: "drift" | "step" | "off";
  autoplaySpeed?: number;
  aspect?: number;
  size?: number;
  curvature?: number;
  gap?: number;
  reflection?: number;
  dim?: number;
  showCaption?: boolean;
  onIndexChange?: (index: number) => void;
  onSelect?: (image: CarouselImage, index: number) => void;
  className?: string;
};

export default function ConcaveCarousel({
  images,
  autoplay = "drift",
  autoplaySpeed = 1,
  aspect = 1.3,
  size = 0.23,
  curvature = 1,
  gap = 38,
  reflection = 0.2,
  dim = 0.35,
  showCaption = true,
  onIndexChange,
  onSelect,
  className = "",
}: ConcaveCarouselProps) {
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);

  // CAPTION
  const [displayedCaptionIndex, setDisplayedCaptionIndex] = useState(0);
  const [captionVisible, setCaptionVisible] = useState(true);

  const rotationRef = useRef(0);
  const dragStartX = useRef(0);
  const dragStartRotation = useRef(0);
  const lastX = useRef(0);
  const lastTime = useRef(0);
  const velocity = useRef(0);
  const moved = useRef(false);
  const wheelLock = useRef(false);

  const step = gap;
  const radius = 520 * curvature;

  // ACTIVE INDEX
  const activeIndex =
    images.length > 0
      ? ((Math.round(rotation / step) % images.length) + images.length) %
        images.length
      : 0;

  const updateRotation = useCallback((value: number) => {
    rotationRef.current = value;
    setRotation(value);
  }, []);

  const move = useCallback(
    (direction: number) => {
      updateRotation(rotationRef.current + direction * step);
    },
    [step, updateRotation],
  );

  const snap = useCallback(() => {
    const nearest = Math.round(rotationRef.current / step);
    updateRotation(nearest * step);
  }, [step, updateRotation]);

  // ACTIVE INDEX CALLBACK
  useEffect(() => {
    if (images.length > 0) {
      onIndexChange?.(activeIndex);
    }
  }, [activeIndex, images.length, onIndexChange]);

  // CAPTION TRANSITION
  // CAPTION TRANSITION
  useEffect(() => {
    if (activeIndex === displayedCaptionIndex) {
      const frame = requestAnimationFrame(() => {
        setCaptionVisible(true);
      });

      return () => cancelAnimationFrame(frame);
    }

    // Beri jeda sedikit sebelum caption lama mulai keluar
    const fadeTimer = window.setTimeout(() => {
      setCaptionVisible(false);
    }, 150);

    // Tunggu animasi fade-out selesai sebelum mengganti caption
    const changeTimer = window.setTimeout(() => {
      setDisplayedCaptionIndex(activeIndex);
    }, 850);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(changeTimer);
    };
  }, [activeIndex, displayedCaptionIndex]);

  // AUTOPLAY LOOPING
  useEffect(() => {
    if (autoplay === "off" || dragging || images.length < 2) {
      return;
    }

    if (autoplay === "drift") {
      const interval = window.setInterval(() => {
        updateRotation(rotationRef.current + 0.12 * autoplaySpeed);
      }, 16);

      return () => window.clearInterval(interval);
    }

    const interval = window.setInterval(
      () => {
        move(1);
      },
      3000 / Math.max(autoplaySpeed, 0.1),
    );

    return () => window.clearInterval(interval);
  }, [autoplay, autoplaySpeed, dragging, images.length, move, updateRotation]);

  // INERTIA
  useEffect(() => {
    if (dragging || images.length < 2) return;

    let frame = 0;

    const animate = () => {
      velocity.current *= 0.94;

      if (Math.abs(velocity.current) < 0.0005) {
        velocity.current = 0;
        snap();
        return;
      }

      updateRotation(rotationRef.current + velocity.current * 16);

      frame = requestAnimationFrame(animate);
    };

    if (Math.abs(velocity.current) > 0.0005) {
      frame = requestAnimationFrame(animate);
    } else {
      snap();
    }

    return () => cancelAnimationFrame(frame);
  }, [dragging, images.length, snap, updateRotation]);

  // DRAG START
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;

    setDragging(true);
    moved.current = false;

    dragStartX.current = event.clientX;
    dragStartRotation.current = rotationRef.current;
    lastX.current = event.clientX;
    lastTime.current = performance.now();

    velocity.current = 0;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  // DRAG MOVE
  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;

    const now = performance.now();
    const delta = event.clientX - lastX.current;
    const elapsed = Math.max(now - lastTime.current, 1);

    const stageWidth = event.currentTarget.clientWidth;
    const sensitivity = (step * 1.5) / stageWidth;

    const totalDelta = event.clientX - dragStartX.current;

    if (Math.abs(totalDelta) > 5) {
      moved.current = true;
    }

    updateRotation(dragStartRotation.current - totalDelta * sensitivity);

    velocity.current = (-delta * sensitivity) / elapsed;

    lastX.current = event.clientX;
    lastTime.current = now;
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  // MOUSE WHEEL
  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (wheelLock.current) return;

    const delta =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    if (Math.abs(delta) < 5) return;

    event.preventDefault();
    wheelLock.current = true;

    move(delta > 0 ? 1 : -1);

    window.setTimeout(() => {
      wheelLock.current = false;
    }, 350);
  };

  if (!images.length) return null;

  // POSISI LOOPING: HANYA 3 KARTU TERDEKAT
  const positionedImages = images
    .map((image, index) => {
      const rawPosition = index - rotation / step;

      // Ambil posisi terdekat dari tengah carousel
      const position =
        ((((rawPosition + images.length / 2) % images.length) + images.length) %
          images.length) -
        images.length / 2;

      const distance = Math.abs(position * step);

      return {
        image,
        index,
        position,
        distance,
      };
    })
    .sort((a, b) => a.distance - b.distance)
    .slice(0, 3);

  return (
    <section className={`relative w-full overflow-hidden ${className}`}>
      {/* CAROUSEL STAGE */}
      <div
        className={`
          relative flex h-[420px] sm:h-[480px] md:h-[540px]
          w-full items-center justify-center
          overflow-hidden
          [perspective:1200px]
          [perspective-origin:50%_40%]
          touch-pan-y select-none
          ${dragging ? "cursor-grabbing" : "cursor-grab"}
        `}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onWheel={handleWheel}
      >
        {/* TRACK */}
        <div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{
            transform: `translateZ(${radius}px)`,
          }}
        >
          {positionedImages.map(({ image, index, position, distance }) => {
            const isActive = index === activeIndex;

            // Sudut dibatasi hanya untuk kartu di sekitar tengah.
            // Tidak ada rotasi 360 derajat melewati depan.
            const angle = position * step;

            const scale = Math.max(0.8, 1 - (distance / 180) * 0.2);

            const opacity = Math.max(0.25, 1 - (distance / 180) * dim);

            return (
              <div
                key={`${image.src}-${index}`}
                className="
                    absolute left-1/2 top-[40%]
                    min-w-[130px] max-w-[280px]
                    [transform-style:preserve-3d]
                  "
                style={{
                  width: `${size * 100}%`,
                  transform: `
                      translate(-50%, -50%)
                      rotateY(${angle}deg)
                      translateZ(-${radius}px)
                      scale(${scale})
                    `,
                  zIndex: Math.round(180 - distance),
                  opacity,
                }}
                onClick={() => {
                  if (moved.current) return;

                  if (!isActive) {
                    updateRotation(rotationRef.current + angle);
                  } else {
                    onSelect?.(image, index);
                  }
                }}
              >
                {/* IMAGE */}
                <div
                  className="
    relative w-full overflow-hidden
    rounded-xl bg-neutral-200
    shadow-[0_15px_35px_rgba(0,0,0,0.15)]
    ring-1 ring-black/5
    transition-transform duration-[800ms]
    ease-[cubic-bezier(0.22,1,0.36,1)]
  "
                  style={{
                    aspectRatio: aspect,
                    transform:
                      isActive ||
                      (index === displayedCaptionIndex && !captionVisible)
                        ? "translateY(-18px)"
                        : "translateY(0px)",
                  }}
                >
                  <img
                    src={image.src}
                    alt={image.title}
                    draggable={false}
                    className="pointer-events-none h-full w-full object-cover"
                    style={{
                      WebkitBoxReflect: `
        below 8px
        linear-gradient(
          transparent,
          rgba(255,255,255,${reflection})
        )
      `,
                    }}
                  />
                </div>

                {/* CAPTION: HANYA GAMBAR TENGAH */}
                {/* CAPTION: HANYA GAMBAR TENGAH */}
                {showCaption && index === displayedCaptionIndex && (
                  <div
                    className="
      mt-5 w-full text-center
      transition-[opacity,transform]
      duration-[750ms]
      ease-[cubic-bezier(0.22,1,0.36,1)]
      will-change-[opacity,transform]
    "
                    style={{
                      opacity: captionVisible ? 1 : 0,
                      transform: captionVisible
                        ? "translateY(0px)"
                        : "translateY(-18px)",
                    }}
                  >
                    <h3 className="text-sm font-semibold sm:text-base">
                      {image.title}
                    </h3>

                    {image.description && (
                      <p className="mt-1 text-[10px] leading-relaxed text-neutral-500 sm:text-xs">
                        {image.description}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CONTROLS */}
      <div
        className="
        mt-3 flex items-center
        justify-center gap-6 text-sm
      "
      >
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Previous image"
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full border border-current
            transition-all duration-200
            hover:bg-black hover:text-white
          "
        >
          ←
        </button>

        <span className="tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")}
          <span className="mx-1 text-neutral-400">/</span>
          {String(images.length).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Next image"
          className="
            flex h-10 w-10 items-center justify-center
            rounded-full border border-current
            transition-all duration-200
            hover:bg-black hover:text-white
          "
        >
          →
        </button>
      </div>
    </section>
  );
}
