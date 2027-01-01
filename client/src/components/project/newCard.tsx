"use client";

import { useRef, type PointerEvent } from "react";
import Link from "next/link";

import type { Project } from "@/lib/data";

export type Member = {
  name: string;
  socials: { label: string; url: string }[];
};

export type ProjectCardData = Pick<
  Project,
  "slug" | "image" | "title" | "description" | "genre" | "github" | "web"
>;

export default function ProjectCard({ data }: { data: ProjectCardData }) {
  const { slug, image, title, description, genre } = data;

  const hintRef = useRef<HTMLSpanElement>(null);

  const moveHint = (e: PointerEvent<HTMLAnchorElement>) => {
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

  const face =
    "relative flex flex-col rounded-3xl border [grid-area:1/1] [backface-visibility:hidden]";

  return (
    <div className="w-full [perspective:1400px] m-2 font-jakarta max-w-sm h-[380px]">
      <div className="h-full grid hover:cursor-pointer">
        <Link
          href={`/project/details/${slug}`}
          onPointerMove={moveHint}
          onPointerLeave={hideHint}
          aria-label={`Lihat detail ${title}`}
          className={`${face} group dark:border-neutral-700 dark:bg-black/30 p-2 bg-slate-100 border-neutral-300 dark:text-white`}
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

          <span
            ref={hintRef}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-[130%] whitespace-nowrap rounded-full border border-neutral-600 dark:bg-black bg-white px-4 py-2 text-sm font-medium text-black dark:text-white shadow-lg opacity-0 group-focus-visible:!opacity-100"
          >
            Click for detail
          </span>
        </Link>
      </div>
    </div>
  );
}
