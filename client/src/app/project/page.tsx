import { Suspense } from "react";
import Hero from "@/components/hero";
import Navigation from "@/components/navigation";
import NewCard from "@/components/project/newCard";
import { getProjects } from "@/lib/data";

async function ProjectGrid() {
  const projects = await getProjects();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 items-center justify-center gap-5 mx-5">
      {projects.map((p) => (
        <NewCard key={p.slug} data={p} />
      ))}
    </div>
  );
}

const ProjectPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 ">
      <div className="w-full max-w-[700px] h-full border border-black/20 dark:border-white/15 text-black dark:text-[#ededed] bg-white dark:bg-[#141414]">
        <Hero />
        <div className="my-4">
          <Navigation />
        </div>

        <Suspense fallback={null}>
          <ProjectGrid />
        </Suspense>
      </div>
    </div>
  );
};

export default ProjectPage;
