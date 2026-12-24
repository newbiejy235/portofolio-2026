import Portofolio from "@/components/fullWebsites/portofolio";
import React from "react";
import ThemeBackground from "@/components/themeBackground";

const Page = () => {
  return (
    <main className="relative min-h-screen w-full">
      <ThemeBackground />

      <div className="relative z-10">
        <Portofolio />
      </div>
    </main>
  );
};

export default Page;
