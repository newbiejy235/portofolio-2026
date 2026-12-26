"use client";

import React, { useEffect, useState } from "react";
import { DynamicIcon } from "lucide-react/dynamic";
import HeroBanner from "./heroBanner";
import { PawPrint, Globe, Mail } from "lucide-react";
import api from "@/lib/api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import {
  faInstagram,
  faGithub,
  faLinkedin,
  faGoogle,
} from "@fortawesome/free-brands-svg-icons";

interface BadgeData {
  badges_id: number;
  status: string;
  logo: string;
  description: string;
  color: string;
}

const Hero = () => {
  const email = "adifhalim2009@gmail.com";

  const subject = encodeURIComponent("Let's Work Together");
  const body = encodeURIComponent(
    "Hello, I would like to discuss a project with you.",
  );
  const [badges, setBadges] = useState<BadgeData[]>([]);

  useEffect(() => {
    const getBadges = async () => {
      try {
        const response = await api.get("/badges");

        const activeBadges: BadgeData[] = response.data.data.filter(
          (badge: BadgeData) => badge.status === "active",
        );

        setBadges(activeBadges);
      } catch (error) {
        console.error("Gagal mengambil badges:", error);
      }
    };

    getBadges();
  }, []);

  return (
    <div className="flex flex-col items-start justify-center font-jakarta">
      <HeroBanner />

      <div className="xl:mx-10 mx-5 flex flex-col space-y-3">
        {/* Name */}
        <div className="flex items-center gap-2">
          <h1 className="font-mono">ADIF HALIM ALAMSYAH</h1>
          <PawPrint size={16} strokeWidth={1.25} />
        </div>

        {/* Location */}
        <div className="flex items-center gap-2 mb-10">
          <Globe size={16} strokeWidth={1.25} />
          <p className="text-[12px] font-light">West Java, Indonesia</p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          {badges.map((badge) => (
            <div
              key={badge.badges_id}
              className="flex items-center gap-1.5 rounded border px-3 py-1 font-jakarta"
              style={{
                borderColor: `${badge.color}`,
                backgroundColor: `${badge.color}`,
                color: "#ffffff",
              }}
              title={badge.description}
            >
              <DynamicIcon
                name={badge.logo.toLowerCase() as any}
                size={14}
                strokeWidth={1.8}
              />

              <span className="text-xs font-medium">{badge.description}</span>
            </div>
          ))}
        </div>

        <p className="font-extralight text-sm">
          Building functional, responsive web apps that blend clean code with
          thoughtful design. <br /> Currently studying at SMK Taruna Bhakti.
        </p>

        <div className="flex items-star gap-10 text-3xl mt-10">
          <a className="hover:-translate-y-1 transition duration-150" href="https://github.com/newbiejy235">
            <FontAwesomeIcon icon={faGithub} />
          </a>
          <a className="hover:-translate-y-1 transition duration-150" href="https://www.instagram.com/adif_portofolio/">
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a className="hover:-translate-y-1 transition duration-150" href="https://www.linkedin.com/in/adif-halim-alamsyah-283a7340b/">
            <FontAwesomeIcon icon={faLinkedin} />
          </a>
          <a className="hover:-translate-y-1 transition duration-150" href={`mailto:${email}?subject=${subject}&body=${body}`}>
            <FontAwesomeIcon icon={faGoogle} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;
