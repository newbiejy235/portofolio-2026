import Hero from "@/components/hero";
import Portofolio from "@/components/fullWebsites/portofolio";
import React from "react";
import PixelSnow from "@/components/PixelSnow";
import Particles from "@/components/Particles";

const Page = () => {
  return (
    <main className="relative min-h-screen w-full">
      <div className="bg-white fixed inset-0 z-0 pointer-events-none">
        <Particles
          particleColors={["#000000", "#eb0050", "#00b3ff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          glow={0.5}
          twinkle={0.3}
          moveParticlesOnHover
          hoverEffect="parallax"
          sizeRandomness={1}
          shape="circle"
          depthOfField={0}
          connections={false}
          connectionDistance={110}
          particleHoverFactor={1}
          hoverRadius={140}
          drift="none"
          driftSpeed={1}
          alphaParticles={false}
          disableRotation={false}
          cameraDistance={20}
          variation={0}
          opacity={1}
          clickBurst
          intro
          lightMode={false}
        />
      </div>

      <div className="relative z-10">
        <Portofolio />
      </div>
    </main>
  );
};

export default Page;
