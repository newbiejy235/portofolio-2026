
"use client";

import { FolderOpen, House, Image } from "lucide-react";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navigation = () => {
  const pathname = usePathname();

  const navItems = [
    {
      label: "Home",
      href: "/",
      icon: House,
    },
    {
      label: "Project",
      href: "/project",
      icon: FolderOpen,
    },
    {
      label: "Gallery",
      href: "/gallery",
      icon: Image,
    },
  ];

  return (
    <nav className="flex items-center justify-center border-t border-b border-black dark:border-white/20 p-4 gap-15">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.label}
            href={item.href}
            className="group relative flex flex-col items-center gap-2"
          >
            {/* Icon wrapper */}
            <div className="relative flex items-center justify-center">
              {/* Background glow */}
              <span
                className={`
                  absolute inset-0 rounded-full
                  transition-all duration-300 ease-out
                  ${
                    isActive
                      ? "scale-150 opacity-100"
                      : "scale-50 opacity-0 group-hover:scale-150 group-hover:opacity-100"
                  }
                `}
              />

              {/* Icon */}
              <Icon
                size={25}
                strokeWidth={1.25}
                className={`
                  relative z-10
                  transition-all duration-300 ease-out
                  ${
                    isActive
                      ? "-translate-y-1 rotate-[-8deg] scale-110 text-purple-500"
                      : "text-neutral-600 group-hover:-translate-y-1 group-hover:rotate-[-8deg] group-hover:scale-110 group-hover:text-purple-500"
                  }
                `}
              />
            </div>

            {/* Text */}
            <p
              className={`
                relative text-sm font-medium
                transition-colors duration-300
                ${
                  isActive
                    ? "text-purple-500"
                    : "text-neutral-600 group-hover:text-purple-500"
                }
              `}
            >
              {item.label}

              {/* Animated underline */}
              <span
                className={`
                  absolute -bottom-1 left-1/2 h-[2px]
                  -translate-x-1/2 rounded-full
                  bg-purple-800 dark:bg-purple-400
                  transition-all duration-300 ease-out
                  ${isActive ? "w-full" : "w-0 group-hover:w-full"}
                `}
              />
            </p>
          </Link>
        );
      })}
    </nav>
  );
};

export default Navigation;
