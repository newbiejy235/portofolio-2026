import Hero from "@/components/hero";
import React from "react";

const Page = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6">
      <div className="w-full max-w-[700px] border border-black/20">
        <Hero />
      </div>
    </div>
  );
};

export default Page;
