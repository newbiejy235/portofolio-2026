import React from "react";
import Hero from "../hero";
import Navigation from "../navigation";
import AboutMe from "../aboutMe";
import Github from "../github/github";
import Stack from "../github/skill";
import ContactCard from "../contact";
import Footer from "../footer";

const Portofolio = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 ">
      <div className="w-full max-w-[700px] border border-black/20 dark:border-white/15 text-black dark:text-[#ededed] bg-white dark:bg-[#141414]">
        <Hero />
        <div className="my-4">
          <Navigation />
        </div>
        <AboutMe />
        <Github />
        <Stack />
        <div className="mt-20 mb-20">
          <ContactCard />
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Portofolio;
