"use client";

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RotateCcw,
  Code2,
} from "lucide-react";
import Link from "next/link";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

export type Member = {
  name: string;
  socials: { label: string; url: string }[];
};

export type ProjectCardData = {
  image: string;
  title: string;
  description: string;
  genre: string[];
  github: string;
  web: string;
};

export default function ProjectCard({ data }: { data: ProjectCardData }) {
  const { image, title, description, genre, github, web } = data;
  const [flipped, setFlipped] = useState(false);
  const [index, setIndex] = useState(0);
  const [teamOpen, setTeamOpen] = useState(false);

  const hintRef = useRef<HTMLSpanElement>(null);

  // Label "Click for detail" mengikuti posisi mouse (tanpa re-render)
  const moveHint = (e: PointerEvent<HTMLButtonElement>) => {
    const hint = hintRef.current;
    if (!hint || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    hint.style.left = `${e.clientX - rect.left}px`;
    hint.style.top = `${e.clientY - rect.top}px`;
    hint.style.opacity = "1";
  };
  const hideHint = () => {
    if (hintRef.current) hintRef.current.style.opacity = "0";
  };

  const flip = () => {
    setTeamOpen(false);
    hideHint();
    setFlipped((v) => !v);
  };

  // Klik di tombol, link, atau area data-no-flip tidak membalik card
  const handleCardClick = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a, [data-no-flip]")) return;
    flip();
  };

  const face =
    "relative flex flex-col rounded-3xl border [grid-area:1/1] [backface-visibility:hidden]";

  return (
    <div className="w-full [perspective:1400px] m-2 font-jakarta max-w-sm h-[380px]">
      <div
        onClick={handleCardClick}
        className={`h-full grid cursor-pointer transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* DEPAN */}
        <div
          className={`${face} group dark:border-neutral-700 dark:bg-black/30 p-2 bg-slate-100 border-neutral-300 dark:text-white`}
          inert={flipped}
        >
          <div className="aspect-[2/1] w-full overflow-hidden rounded-2xl bg-[url('/cloud.jpg')] bg-cover bg-center">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-contain object-top px-6 pt-4 transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
            />
          </div>

          <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-400">
              {description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2 text-xs text-neutral-200">
              {genre.map((g) => (
                <li key={g} className="rounded-md bg-neutral-800 px-2.5 py-1">
                  {g}
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={flip}
            onPointerMove={moveHint}
            onPointerLeave={hideHint}
            aria-label={`Lihat detail ${title}`}
            className="group/btn absolute inset-0 rounded-3xl"
          >
            <span
              ref={hintRef}
              className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[130%] whitespace-nowrap rounded-full border border-neutral-600 dark:bg-black bg-white px-4 py-2 text-sm font-medium text-black dark:text-white shadow-lg opacity-0 group-focus-visible/btn:!opacity-100"
            >
              Click for detail
            </span>
          </button>
        </div>

        {/* BELAKANG */}
        <div
          className={`${face} bg-slate-100 border-neutral-300 dark:border-neutral-700 dark:bg-black/30 dark:text-white p-3  [transform:rotateY(180deg)]`}
          inert={!flipped}
        >
          <div className="flex items-start justify-between gap-3 mt-2">
            <h1 className="text-md dark:text-white text-black font-bold ">
              {title}
            </h1>
            <button
              type="button"
              onClick={flip}
              aria-label="Balik ke depan"
              className="rounded-full p-1 hover:cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
          <p className="mt-3 text-sm leading-relaxed dark:text-white text-justify hyphens-auto">
            {description}
          </p>

          <div className="w-full flex justify-start items-center gap-2 text-sm underline bg-slate-200/50 border rounded-2xl px-2 py-2 border-neutral-300 dark:border-neutral-700 dark:bg-black/30 dark:text-white mt-4">
            <FontAwesomeIcon icon={faGithub} />
            <Link href={github}>Github {title}</Link>
          </div>
          <div className="w-full flex justify-start items-center gap-2 text-sm underline bg-slate-200/50 border rounded-2xl px-2 py-2 border-neutral-300 dark:border-neutral-700 dark:bg-black/30 dark:text-white mt-4">
            <Code2 />
            <Link href={web}>Website {title}</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
