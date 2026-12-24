
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faInstagram,
  faLinkedinIn,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

const socialLinks = [
  {
    name: "GitHub",
    icon: faGithub,
    href: "https://github.com/newbiejy235",
  },
  {
    name: "Instagram",
    icon: faInstagram,
    href: "https://instagram.com/yourusername",
  },
  {
    name: "LinkedIn",
    icon: faLinkedinIn,
    href: "https://linkedin.com/in/yourusername",
  },
  {
    name: "Email",
    icon: faEnvelope,
    href: "mailto:your@email.com",
  },
];

const Footer = () => {
  return (
    <footer className="w-full ">
      <div className="relative flex min-h-[110px] w-full flex-col items-center justify-center border-y border-black dark:border-white/20 bg-[#fbfaf6] dark:bg-[#0f0f0f] px-4 py-5 text-black dark:text-[#ededed]">

        {/* Logo */}
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-6 bg-black dark:bg-white/70" />

          <div className="flex flex-col items-center">
            <h2 className="text-[11px] font-medium uppercase tracking-[0.04em]">
              Portfolio
            </h2>
            <span className="text-[4px] uppercase tracking-[0.12em]">
              Adif Halim Alamsyah
            </span>
          </div>

          <span className="h-px w-6 bg-black dark:bg-white/70" />
        </div>

        {/* Social Media */}
        <div className="mt-4 flex items-center justify-center gap-5">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target={social.name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.name}
              className="text-black dark:text-[#ededed] transition-all duration-200 hover:-translate-y-1 hover:text-neutral-500 dark:hover:text-neutral-400"
            >
              <FontAwesomeIcon
                icon={social.icon}
                className="h-[13px] w-[13px]"
              />
            </a>
          ))}
        </div>

        {/* Copyright */}
        <p className="absolute bottom-1.5 right-2 text-[5px] tracking-tight text-black dark:text-[#ededed]">
          © newbiejy235 Copyright {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
