import { FolderOpen, House, Image } from "lucide-react";
import React from "react";
import Link from "next/link";

const Navigation = () => {
  return (
    <nav className="flex items-center justify-center border-t border-b border-black dark:border-white/20 p-4 gap-15 ">
      <Link
        href="/"
        className="group relative flex flex-col items-center gap-2"
      >
        {/* Icon wrapper */}
        <div className="relative flex items-center justify-center">
          {/* Background glow */}
          <span
            className="
      absolute inset-0
      scale-50 rounded-full
      bg-sky-100 dark:bg-sky-900/40 opacity-0
      transition-all duration-300
      group-hover:scale-150
      group-hover:opacity-100
    "
          />

          {/* Icon */}
          <House
            size={25}
            strokeWidth={1.25}
            className="
        relative z-10
        transition-all duration-300 ease-out
        group-hover:-translate-y-1
        group-hover:rotate-[-8deg]
        group-hover:scale-110
        group-hover:text-purple-500
      "
          />
        </div>

        {/* Text */}
        <p
          className="
    relative text-sm font-medium
    text-neutral-600 dark:text-neutral-300
    transition-colors duration-300
    group-hover:text-purple-500
  "
        >
          Home
          {/* Animated underline */}
          <span
            className="
      absolute -bottom-1 left-1/2
      h-[2px] w-0
      -translate-x-1/2
      rounded-full bg-purple-800 dark:bg-purple-400
      transition-all duration-300 ease-out
      group-hover:w-full
    "
          />
        </p>
      </Link>

      <Link
        href="/"
        className="group relative flex flex-col items-center gap-2"
      >
        {/* Icon wrapper */}
        <div className="relative flex items-center justify-center">
          {/* Background glow */}
          <span
            className="
      absolute inset-0
      scale-50 rounded-full
      bg-sky-100 dark:bg-sky-900/40 opacity-0
      transition-all duration-300
      group-hover:scale-150
      group-hover:opacity-100
    "
          />

          {/* Icon */}
          <FolderOpen
            size={25}
            strokeWidth={1.25}
            className="
        relative z-10
        transition-all duration-300 ease-out
        group-hover:-translate-y-1
        group-hover:rotate-[-8deg]
        group-hover:scale-110
        group-hover:text-purple-500
      "
          />
        </div>

        {/* Text */}
        <p
          className="
    relative text-sm font-medium
    text-neutral-600 dark:text-neutral-300
    transition-colors duration-300
    group-hover:text-purple-500
  "
        >
          Project
          {/* Animated underline */}
          <span
            className="
      absolute -bottom-1 left-1/2
      h-[2px] w-0
      -translate-x-1/2
      rounded-full bg-purple-800 dark:bg-purple-400
      transition-all duration-300 ease-out
      group-hover:w-full
    "
          />
        </p>
      </Link>

      <Link
        href="/"
        className="group relative flex flex-col items-center gap-2"
      >
        {/* Icon wrapper */}
        <div className="relative flex items-center justify-center">
          {/* Background glow */}
          <span
            className="
      absolute inset-0
      scale-50 rounded-full
      bg-sky-100 dark:bg-sky-900/40 opacity-0
      transition-all duration-300
      group-hover:scale-150
      group-hover:opacity-100
    "
          />

          {/* Icon */}
          <Image
            size={25}
            strokeWidth={1.25}
            className="
        relative z-10
        transition-all duration-300 ease-out
        group-hover:-translate-y-1
        group-hover:rotate-[-8deg]
        group-hover:scale-110
        group-hover:text-purple-500
      "
          />
        </div>

        {/* Text */}
        <p
          className="
    relative text-sm font-medium
    text-neutral-600 dark:text-neutral-300
    transition-colors duration-300
    group-hover:text-purple-500
  "
        >
          Gallery
          {/* Animated underline */}
          <span
            className="
      absolute -bottom-1 left-1/2
      h-[2px] w-0
      -translate-x-1/2
      rounded-full bg-purple-800 dark:bg-purple-400
      transition-all duration-300 ease-out
      group-hover:w-full
    "
          />
        </p>
      </Link>
    </nav>
  );
};

export default Navigation;
