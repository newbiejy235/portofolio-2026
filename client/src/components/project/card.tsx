import React from "react";
import TiltedCard, { TiltedCardLayer } from "../TiltedCard";

interface ProjectCardProps {
  image: string;
  title: string;
  description: string;
  genres: string[];
}

const ProjectCard = ({
  image,
  title,
  description,
  genres,
}: ProjectCardProps) => {
  return (
    <TiltedCard
      imageSrc={image}
      captionText={title}
      containerHeight="220px"
      containerWidth="100%"
      imageHeight="220px"
      imageWidth="100%"
      rotateAmplitude={10}
      scaleOnHover={1.03}
      glare={0.3}
      shadow={0.4}
      backContent={
        <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#1b1b1b] text-white border border-white/10 rounded-xl">
          {/* HEADER */}
          <div className="flex items-center gap-3">
            <img
              src={image}
              alt={title}
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover shrink-0"
            />

            <div className="min-w-0">
              <h3 className="text-sm sm:text-base ">
                {title}
              </h3>

              <p className="text-[11px] sm:text-xs text-white/50">
                Project Portfolio
              </p>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="flex-1 flex flex-col justify-center py-3">
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed line-clamp-4">
              {description}
            </p>
          </div>

          {/* GENRES */}
          <div className="flex flex-wrap gap-2">
            {genres.map((genre, index) => (
              <span
                key={`${genre}-${index}`}
                className="text-[9px] sm:text-[10px] text-white/70 border border-white/20 rounded-md px-2.5 py-1"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      }
    >
      {/* FRONT COVER */}
      <TiltedCardLayer depth={30}>
        <div className="absolute inset-0 flex flex-col justify-end p-4 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
          <h3 className="text-white text-sm">
            {title}
          </h3>
        </div>
      </TiltedCardLayer>
    </TiltedCard>
  );
};

export default ProjectCard;
