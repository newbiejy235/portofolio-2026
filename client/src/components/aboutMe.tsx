
"use client";

import api from "@/lib/api";
import { Instrument_Sans, Poppins } from "next/font/google";
import { useEffect, useRef, useState } from "react";

const poppins = Poppins({ subsets: ["latin"], weight: ["300", "400", "600"] });
const instrument = Instrument_Sans({ subsets: ["latin"] });

// ===== ISI SENDIRI =====
const PROFILE = {
  avatarUrl: "/857886769_17913405813540913_4905512815174616268_n.jpg",
  handle: "@adif_portofolio",
  captionName: "adif",
  caption: "new portofolio, made in 2026",
  followUrl: "https://www.instagram.com/adif_portofolio/",
};

const HIGHLIGHT = "Digital Reality";

type About = {
  about_id: number;
  title: string;
  description: string;
  img_url: string;
  status: string;
};

const AboutMe = () => {
  const [about, setAbout] = useState<About | null>(null);
  const [message, setMessage] = useState("Loading...");

  // State untuk animasi rotate
  const [isVisible, setIsVisible] = useState(false);

  // Ref untuk mendeteksi mockup
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const getAbout = async () => {
      try {
        const res = await api.get("/images");
        const list: About[] = res.data.data;
        const active = list.find((item) => item.status === "active");

        if (active) setAbout(active);
        else setMessage("Belum ada data about yang active.");
      } catch (error) {
        console.error(error);
        setMessage("Gagal ambil data about. Coba refresh halaman.");
      }
    };

    getAbout();
  }, []);

  // Observer untuk mendeteksi mockup ketika masuk viewport
  useEffect(() => {
    const element = mockupRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      {
        threshold: 0.35,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [about]);

  if (!about) return <p className="p-8 text-center">{message}</p>;

  const [before, after] = about.title.split(HIGHLIGHT);

  return (
    <section
      className={`${poppins.className} w-full text-black dark:text-[#ededed] [container-type:inline-size]`}
    >
      <div className="relative mx-auto max-w-[1280px] aspect-[767/431] [--u:calc(min(100cqw,1280px)/767)] [@container(max-width:640px)]:aspect-auto [@container(max-width:640px)]:pb-8 [@container(max-width:640px)]:[--u:calc(100cqw/345)]">

        {/* INSTAGRAM MOCKUP */}
        <div
          ref={mockupRef}
          className="absolute left-[calc(55*var(--u))] top-[calc(5*var(--u))] w-[calc(345*var(--u))] h-[calc(425*var(--u))] [@container(max-width:640px)]:relative [@container(max-width:640px)]:left-0 [@container(max-width:640px)]:top-0"
        >
          {/* Instagram Card */}
          <div
            className={`
              absolute left-[calc(36*var(--u))] top-[calc(25.5*var(--u))]
              w-[calc(275*var(--u))] h-[calc(374*var(--u))]
              bg-[#f4f4f4]
              [box-shadow:calc(5*var(--u))_calc(4*var(--u))_calc(2*var(--u))_#6325FF4D]
              transition-transform duration-700 ease-in-out
              ${isVisible ? "rotate-[-8.7deg]" : "rotate-0"}
            `}
          >
            <div className="absolute -translate-x-1/2 -translate-y-1/2 left-[calc(29*var(--u))] top-[calc(28*var(--u))] w-[calc(31*var(--u))] h-[calc(31*var(--u))] overflow-hidden rounded-full bg-neutral-300">
              {PROFILE.avatarUrl && (
                <img
                  src={PROFILE.avatarUrl}
                  alt=""
                  className="block h-full w-full object-cover"
                />
              )}
            </div>

            <span className="absolute text-black -translate-x-1/2 -translate-y-1/2 left-[calc(90*var(--u))] top-[calc(30*var(--u))] text-[length:calc(8.2*var(--u))] whitespace-nowrap font-semibold">
              {PROFILE.handle}
            </span>

            <a
              className="absolute -translate-x-1/2 -translate-y-1/2 left-[calc(226*var(--u))] top-[calc(32*var(--u))] w-[calc(51*var(--u))] h-[calc(13*var(--u))] text-[length:calc(6.5*var(--u))] grid place-items-center rounded-[calc(4*var(--u))] border-[length:calc(1*var(--u))] border-solid border-[#1b75bb] bg-white font-semibold text-black no-underline"
              href={PROFILE.followUrl || undefined}
            >
              Follow
            </a>

            <svg
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[calc(18*var(--u))] h-[calc(18*var(--u))] fill-none [stroke-width:1.8] [stroke-linejoin:round] left-[calc(22*var(--u))] top-[calc(314.5*var(--u))] stroke-[#ff1f1f]"
              viewBox="0 0 24 24"
            >
              <path d="M12 21C5 15.5 2.5 12 2.5 8.5a5 5 0 0 1 9.5-2.2 5 5 0 0 1 9.5 2.2C21.500 12 19 15.500 12 21Z" />
            </svg>

            <svg
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[calc(18*var(--u))] h-[calc(18*var(--u))] fill-none [stroke-width:1.8] [stroke-linejoin:round] left-[calc(54*var(--u))] top-[calc(315*var(--u))] stroke-black"
              viewBox="0 0 24 24"
            >
              <path d="M21 21l-1.6-4.800A9 9 0 1 0 16.200 19.400Z" />
            </svg>

            <svg
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[calc(18*var(--u))] h-[calc(18*var(--u))] fill-none [stroke-width:1.8] [stroke-linejoin:round] left-[calc(85*var(--u))] top-[calc(315*var(--u))] stroke-black"
              viewBox="0 0 24 24"
            >
              <path d="M22 3H2l8 7.500V21l5-8.500L22 3ZM10 10.500 22 3" />
            </svg>

            <svg
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[calc(18*var(--u))] h-[calc(18*var(--u))] fill-none [stroke-width:1.8] [stroke-linejoin:round] left-[calc(246*var(--u))] top-[calc(314*var(--u))] stroke-black"
              viewBox="0 0 24 24"
            >
              <path d="M5 3h14v18l-7-5-7 5Z" />
            </svg>

            <p className="absolute text-black left-[calc(14*var(--u))] top-[calc(351*var(--u))] text-[length:calc(8.6*var(--u))] m-0 -translate-y-1/2 whitespace-nowrap font-light">
              <strong className="font-semibold">{PROFILE.captionName}</strong>{" "}
              {PROFILE.caption}
            </p>
          </div>

          {/* Instagram Image */}
          <div
            className={`
              absolute left-[calc(61.5*var(--u))] top-[calc(97*var(--u))]
              w-[calc(219*var(--u))] h-[calc(210*var(--u))]
              p-[calc(1.2*var(--u))]
              [background:linear-gradient(180deg,#35b8f5,#0a4dff)]
              transition-transform duration-700 ease-in-out
              ${isVisible ? "rotate-[-2.7deg]" : "rotate-0"}
            `}
          >
            <img
              src={about.img_url}
              alt="Foto profil"
              className="block h-full w-full object-cover"
            />
          </div>
        </div>

        {/* ABOUT DESCRIPTION */}
        <div className="absolute left-[calc(415*var(--u))] top-[calc(99*var(--u))] w-[calc(275*var(--u))] [@container(max-width:640px)]:static [@container(max-width:640px)]:w-auto [@container(max-width:640px)]:px-6">
          <h2 className="m-0 ml-[calc(8*var(--u))] whitespace-pre-line text-[length:calc(26*var(--u))] font-normal leading-[calc(38.5*var(--u))] [@container(max-width:640px)]:ml-0 [@container(max-width:640px)]:text-[28px] [@container(max-width:640px)]:leading-[40px] mb-5">
            {before}
            {after !== undefined && (
              <>
                <span className="text-[#9b85f7]">{HIGHLIGHT}</span>
                {after}
              </>
            )}
          </h2>

          <p
            className={`${instrument.className} m-0 mt-[calc(9*var(--u))] whitespace-pre-line text-[length:calc(14.8*var(--u))] font-medium leading-[calc(18*var(--u))] [@container(max-width:640px)]:mt-4 [@container(max-width:640px)]:text-[16px] [@container(max-width:640px)]:leading-[24px]`}
          >
            {about.description.replace(/\n/g, "\n\n")}
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
