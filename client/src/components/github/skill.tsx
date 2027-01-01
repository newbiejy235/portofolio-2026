"use client";

import React from "react";

interface Skill {
  name: string;
  icon: string;
  background: string;
  color?: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

const categories: SkillCategory[] = [
  {
    title: "Frontend",
    skills: [
      {
        name: "HTML5",
        icon: "https://cdn.simpleicons.org/html5/FFFFFF",
        background: "#E34F26",
      },
      {
        name: "CSS3",
        icon: "https://cdn.simpleicons.org/css/ffffff",
        background: "#1572B6",
      },
      {
        name: "TAILWIND",
        icon: "https://cdn.simpleicons.org/tailwindcss/FFFFFF",
        background: "#06B6D4",
      },
      {
        name: "JAVASCRIPT",
        icon: "https://cdn.simpleicons.org/javascript/000000",
        background: "#F7DF1E",
        color: "#171717",
      },
      {
        name: "TYPESCRIPT",
        icon: "https://cdn.simpleicons.org/typescript/FFFFFF",
        background: "#3178C6",
      },
      {
        name: "REACT",
        icon: "https://cdn.simpleicons.org/react/61DAFB",
        background: "#20252B",
      },
      {
        name: "NEXT.JS",
        icon: "https://cdn.simpleicons.org/nextdotjs/FFFFFF",
        background: "#050505",
      },
    ],
  },
  {
    title: "Backend & Tools",
    skills: [
      {
        name: "NODE.JS",
        icon: "https://cdn.simpleicons.org/nodedotjs/FFFFFF",
        background: "#43853D",
      },
      {
        name: "EXPRESS",
        icon: "https://cdn.simpleicons.org/express/FFFFFF",
        background: "#171717",
      },
      {
        name: "PYTHON",
        icon: "https://cdn.simpleicons.org/python/FFFFFF",
        background: "#3776AB",
      },
      {
        name: "MYSQL",
        icon: "https://cdn.simpleicons.org/mysql/FFFFFF",
        background: "#4479A1",
      },
    ],
  },
  {
    title: "Mobile",
    skills: [
      {
        name: "FLUTTER",
        icon: "https://cdn.simpleicons.org/flutter/FFFFFF",
        background: "#02569B",
      },
      {
        name: "DART",
        icon: "https://cdn.simpleicons.org/dart/FFFFFF",
        background: "#0175C2",
      },
      {
        name: "REACT NATIVE",
        icon: "https://cdn.simpleicons.org/react/61DAFB",
        background: "#20252B",
      },
    ],
  },
  {
    title: "Design",
    skills: [
      {
        name: "FIGMA",
        icon: "https://cdn.simpleicons.org/figma/FFFFFF",
        background: "#F24E1E",
      },
      {
        name: "ILLUSTRATOR",
        icon: "https://cdn.simpleicons.org/medibangpaint/ffffff",
        background: "#330000",
      },
      {
        name: "CANVA",
        icon: "https://cdn.simpleicons.org/circle/ffffff",
        background: "#00C4CC",
      },
    ],
  },
  {
    title: "Version Control",
    skills: [
      {
        name: "GIT",
        icon: "https://cdn.simpleicons.org/git/FFFFFF",
        background: "#F05032",
      },
      {
        name: "GITHUB",
        icon: "https://cdn.simpleicons.org/github/FFFFFF",
        background: "#171717",
      },
    ],
  },
];

const Stack = () => {
  return (
    <section className="w-full px-3 py-5 text-black dark:text-[#ededed] sm:px-4">
      <div className="w-full space-y-3">
        <h2 className="border-b border-black dark:border-white/25 pb-2 text-[16px] font-bold ">
          Stack
        </h2>

        {categories.map((category) => (
          <div key={category.title} className="space-y-2.5">
            <h3 className="text-[11px] font-bold">{category.title}</h3>

            <div className="flex flex-wrap items-center gap-1.5">
              {category.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="flex h-[23px] items-center gap-1.5 px-2.5 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: skill.background,
                    color: skill.color || "#ffffff",
                  }}
                >
                  <img
                    src={skill.icon}
                    alt=""
                    className="h-[12px] w-[12px] object-contain"
                  />

                  <span className="text-[9px] font-bold tracking-[1px]">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stack;
