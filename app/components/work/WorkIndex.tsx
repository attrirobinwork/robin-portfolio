import Link from "next/link";
import { ViewTransition } from "react";
import { projects } from "@/app/src/data/projects";
import ProjectVisual from "./ProjectVisual";

/** Work laid out like frames on a design canvas; hovering one selects it. */
export default function WorkIndex() {
  return (
    <div className="mx-auto max-w-7xl px-6 pb-32 pt-36 lg:px-10 lg:pt-44">
      <h1 className="display max-w-4xl text-[clamp(3rem,8.5vw,8rem)] text-white" style={{ "--w": 75 } as React.CSSProperties}>
        Complex products, made usable
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
        Eight products across analytics, HR, logistics, pharma, retail and Web3.
      </p>

      <ul className="mt-20 grid gap-x-8 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => {
          const wide = i === 0 || i === projects.length - 1;
          return (
          <li key={project.slug} className={wide ? "md:col-span-2" : ""}>
            <Link href={`/case-studies/${project.slug}`} className="group block">
              <div className="mb-3 flex items-baseline justify-between gap-4">
                <h2 className={`font-medium text-white group-hover:text-[#ff8a4d] ${wide ? "text-2xl" : "text-xl"}`}>
                  {project.title}
                </h2>
                <p className="text-right text-sm text-gray-400">{project.category}</p>
              </div>
              <div className="relative">
                <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
                  <div className="aspect-video overflow-hidden bg-[#111]">
                    <ProjectVisual
                      project={project}
                      eager={i === 0}
                      sizes={wide ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                    />
                  </div>
                </ViewTransition>
                <div aria-hidden className="selected pointer-events-none !absolute inset-0 opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100" />
              </div>
            </Link>
          </li>
          );
        })}
      </ul>
    </div>
  );
}
