"use client";

import React, { useEffect, useRef, useState } from "react";
import api from "@/lib/api";
import { useTheme } from "@/components/themeProvider";

interface AudioData {
  mp_id: number;
  status: string;
  title: string;
  record: string;
  publicId: string;
}

const HeroBanner = () => {
  const { toggleTheme } = useTheme();
  const [audio, setAudio] = useState<AudioData | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Tutorial
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutorialStep, setTutorialStep] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);

  // Fetch audio aktif
  useEffect(() => {
    const getAudio = async () => {
      try {
        const response = await api.get("/audio");

        const activeAudio = response.data.data.find(
          (item: AudioData) => item.status === "active",
        );

        if (!activeAudio) return;

        setAudio(activeAudio);

        // Tampilkan tutorial hanya pada kunjungan pertama
        const hasSeenTutorial = localStorage.getItem(
          "music-tutorial-completed",
        );

        if (!hasSeenTutorial) {
          setShowTutorial(true);
        }
      } catch (error) {
        console.error("Gagal mengambil audio:", error);
      }
    };

    getAudio();
  }, []);

  // Play / Pause banner
  const togglePlay = async () => {
    const player = audioRef.current;

    if (!player || !audio) return;

    try {
      if (player.paused) {
        await player.play();
      } else {
        player.pause();
      }
    } catch (error) {
      console.error("Gagal memutar audio:", error);
    }
  };

  // Keyboard Shortcut: Space = Play / Pause
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      // Hanya gunakan Space
      if (event.code !== "Space") return;

      // Hindari trigger berulang ketika tombol ditahan
      if (event.repeat) return;

      // Jangan ganggu input pengguna
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable
      ) {
        return;
      }

      // Jangan mengganggu tombol atau link lain
      if (target.closest("button, a, [role='button']")) return;

      // Jangan jalankan shortcut saat tutorial muncul
      if (showTutorial) return;

      const player = audioRef.current;

      if (!player || !audio) return;

      // Mencegah halaman scroll
      event.preventDefault();

      if (player.paused) {
        player.play().catch((error) => {
          console.error("Gagal memutar audio:", error);
        });
      } else {
        player.pause();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [audio, showTutorial]);

  // Tutorial next
  const nextTutorial = () => {
    if (tutorialStep < 1) {
      setTutorialStep((prev) => prev + 1);
    } else {
      finishTutorial();
    }
  };

  // Tutorial selesai / skip
  const finishTutorial = () => {
    localStorage.setItem("music-tutorial-completed", "true");
    setShowTutorial(false);
  };

  return (
    <>
      <div className="relative mx-4 my-6 flex h-40 flex-col items-start justify-center sm:mx-6 sm:my-8 sm:h-52 lg:m-10 lg:h-60">
        {/* Audio */}
        <audio
          ref={audioRef}
          src={audio?.record}
          preload="metadata"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        />

        {/* BANNER = MEDIA PLAYER BUTTON */}
        <button
          type="button"
          disabled={!audio}
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause music" : "Play music"}
          className="group relative block h-full w-auto max-w-full cursor-pointer rounded-tr-3xl rounded-bl-3xl outline-none"
        >
          <img
            className="h-full w-auto max-w-full rounded-tr-3xl rounded-bl-3xl object-contain"
            src="/Readme-versi-claude.gif"
            alt="Music banner"
          />

          {/* Play / Pause Icon */}

          {/* Song Title - Pure Text */}

          {/* Song Title - Integrated into Spotify Artwork */}
          {audio && (
            <div className="pointer-events-none absolute left-[60.5%] top-[51%] w-[25%] -rotate-[20deg] origin-top-left text-left">
              <p className="truncate text-[clamp(7px,0.75vw,14px)] font-bold tracking-wide text-[#f5f0d5] drop-shadow-[1px_2px_2px_rgba(0,0,0,0.5)]">
                {audio.title}
              </p>

              <p className="mt-0.5 text-[clamp(5px,0.5vw,9px)] font-medium uppercase tracking-[0.2em] text-[#d8e3b9]/80">
                {isPlaying ? "Now Playing" : "Click to Play"}
              </p>
            </div>
          )}
        </button>
        <div className="flex items-center justify-between gap-2 w-full">
          <p className="text-left text-slate-400 text-[10px] font-mono mt-2">
            Click banner!! or press{" "}
            <kbd className="rounded border border-slate-500/40 px-1.5 py-0.5 text-slate-400">
              SPACE
            </kbd>
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Change color mode"
            className="cursor-pointer text-left text-slate-400 text-[10px] font-mono mt-2"
          >
            press{" "}
            <kbd className="rounded border border-slate-500/40 px-1.5 py-0.5 text-slate-400">
              D 
            </kbd>
            to change mode
          </button>
        </div>
      </div>

      {/* GAME-STYLE TUTORIAL */}
      {showTutorial && (
        <div className="fixed inset-0 z-[50]">
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/65" />

          {/* Tutorial Card */}
          <div className="fixed bottom-8 left-1/2 z-[70] w-[calc(100%-40px)] max-w-sm -translate-x-1/2 rounded-2xl border border-white/15 bg-[#171717] p-5 text-white shadow-2xl">
            {/* Progress */}
            <div className="mb-4 flex items-center gap-2">
              {[0, 1].map((step) => (
                <div
                  key={step}
                  className={`h-1 flex-1 rounded-full transition-colors ${
                    tutorialStep >= step ? "bg-white" : "bg-white/20"
                  }`}
                />
              ))}
            </div>

            <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/40">
              Music Tutorial · {tutorialStep + 1}/2
            </p>

            <h3 className="mb-2 text-lg font-semibold">
              {tutorialStep === 0
                ? "A little music?"
                : "That's your music player!"}
            </h3>

            <p className="text-sm leading-relaxed text-white/60">
              {tutorialStep === 0
                ? "Klik banner di atas untuk mulai memutar lagu. Musik akan menemani kamu menjelajahi portfolio ini."
                : "Klik banner sekali lagi untuk menghentikan musik. Judul lagu dan equalizer akan menunjukkan status pemutaran."}
            </p>

            {/* Actions */}
            <div className="mt-6 flex items-center justify-between">
              <button
                onClick={finishTutorial}
                className="text-xs text-white/40 transition hover:text-white"
              >
                Skip tutorial
              </button>

              <button
                onClick={nextTutorial}
                className="rounded-lg bg-white px-5 py-2 text-xs font-semibold text-black transition hover:bg-white/80"
              >
                {tutorialStep === 0 ? "Next →" : "Got it ✓"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HeroBanner;
