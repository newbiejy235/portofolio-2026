import { Suspense } from "react";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import { ArrowLeft, Code2 } from "lucide-react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import Link from "next/link";
import { notFound } from "next/navigation";
import Carousel from "@/components/project/caraousel";
import { getProjectBySlug } from "@/lib/data";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"] });
const poppins = Poppins({ subsets: ["latin"], weight: "600" });

async function DetailContent({
  params,
}: {
  params: PageProps<"/project/details/[slug]">["params"];
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const { title, image, description, genre, github, web, owner, slides } =
    project;
  const link =
    "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2f6f7e]";

  return (
    <>
      <img
        src={image}
        alt={`Thumbnail ${title}`}
        className="h-64 w-full object-cover sm:h-[22rem]"
      />

      <div className="relative -mt-8 rounded-t-[2.5rem] bg-slate-100 pb-12 dark:bg-[#141414] sm:-mt-12">
        <header className="flex flex-wrap items-center gap-4 px-6 pt-8">
          <Link
            href="/project"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-[#17262b] dark:hover:text-white"
          >
            <ArrowLeft size={16} /> Project
          </Link>
        </header>

        <div className="mt-6 flex flex-wrap items-center gap-4 px-6">
          <img
            src={owner.avatar}
            alt={owner.name}
            className="size-16 rounded-full object-cover ring-4 ring-[#e8f0f1]"
          />
          <div className="min-w-0 flex-1">
            <h1
              className={`${poppins.className} text-2xl text-[#17262b] dark:text-white`}
            >
              {title}
            </h1>
            {(github || web) && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link} bg-[#17262b] text-white hover:bg-[#2b4149]`}
                  >
                    <FontAwesomeIcon icon={faGithub} /> GitHub
                  </a>
                )}
                {web && (
                  <a
                    href={web}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${link} bg-[#2f6f7e] text-white hover:bg-[#255a66]`}
                  >
                    <Code2 size={16} /> Website
                  </a>
                )}
              </div>
            )}
          </div>
          <ul className="flex flex-wrap gap-2">
            {genre.map((g) => (
              <li
                key={g}
                className="rounded-md bg-[#e8f0f1] px-2.5 py-1 text-xs font-medium text-[#2f6f7e] dark:bg-neutral-800 dark:text-neutral-200"
              >
                {g}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 px-6 leading-relaxed text-slate-600 dark:text-neutral-300">
          {description}
        </p>

        <div className="mt-10 px-4">
          <Carousel key={slug} slides={slides} />
        </div>
      </div>
    </>
  );
}

export default function DetailPage(
  props: PageProps<"/project/details/[slug]">,
) {
  return (
    <main
      className={`${jakarta.className} flex min-h-screen items-start justify-center px-4 py-6 sm:px-6`}
    >
      <div className="w-full max-w-[820px] overflow-hidden border border-black/20 dark:border-white/15 text-black dark:text-[#ededed] bg-white dark:bg-[#141414]">
        <Suspense fallback={null}>
          <DetailContent params={props.params} />
        </Suspense>
      </div>
    </main>
  );
}
