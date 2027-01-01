"use client";

import Particles from "@/components/Particles";
import { useTheme } from "@/components/themeProvider";

const ThemeBackground = () => {
  const { theme } = useTheme();

  return (
    <div className="bg-white dark:bg-[#0a0a0a] fixed inset-0 z-0 pointer-events-none">
      <Particles
        particleColors={
          theme === "dark"
            ? ["#e5e5e5", "#eb0050", "#00b3ff"]
            : ["#000000", "#eb0050", "#00b3ff"]
        }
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
  );
};

export default ThemeBackground;
