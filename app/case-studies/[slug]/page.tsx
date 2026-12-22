import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowRight } from "lucide-react";
import ProjectVisual from "@/app/components/work/ProjectVisual";
import { designProcess } from "@/app/src/data/process";
import { getProject, projects } from "@/app/src/data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const { color } = project;

  return (
    <article>
      <header className="px-6 pb-16 pt-36 lg:px-10 lg:pt-44" style={{ background: `color-mix(in oklab, ${color} 13%, #0a0a0a)` }}>
        <div className="mx-auto max-w-7xl">
          <h1 className="display text-[clamp(3rem,10vw,9.5rem)]" style={{ color, "--w": 75 } as React.CSSProperties}>
            {project.title}
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-20">
            <p className="max-w-2xl text-xl leading-relaxed text-gray-200 lg:text-2xl lg:leading-relaxed">{project.summary}</p>
            <dl className="grid grid-cols-2 gap-x-12 gap-y-5 self-end lg:grid-cols-1">
              <div>
                <dt className="text-sm text-gray-400">My role</dt>
                <dd className="mt-1 text-white">UI/UX Designer</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-400">Field</dt>
                <dd className="mt-1 text-white">{project.category}</dd>
              </div>
              <div>
                <dt className="text-sm text-gray-400">Tools and methods</dt>
                <dd className="mt-1 text-white">{project.tools.join(", ")}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div style={{ background: `linear-gradient(color-mix(in oklab, ${color} 13%, #0a0a0a) 50%, #0a0a0a 50%)` }} className="px-6 lg:px-10">
        <ViewTransition name={`project-${slug}`} share="morph" default="none">
          <div
            className="mx-auto max-w-7xl overflow-hidden"
            style={{ aspectRatio: project.image ? `${project.image.width} / ${project.image.height}` : "16 / 9" }}
          >
            <ProjectVisual project={project} eager sizes="(min-width: 1280px) 1200px, 100vw" />
          </div>
        </ViewTransition>
        {!project.image && (
          <p className="mx-auto max-w-7xl pt-3 text-sm text-gray-400">Illustration, not a product screen.</p>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {project.challenge && (
          <section className="grid gap-6 pt-28 lg:grid-cols-[1fr_2fr]">
            <h2 className="display text-4xl text-white">The challenge</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-300">{project.challenge}</p>
          </section>
        )}

        <section className="grid gap-8 pt-28 lg:grid-cols-[1fr_2fr]">
          <h2 className="display text-4xl text-white">What it covers</h2>
          <ul>
            {project.covers.map((item) => (
              <li key={item} className="display border-b border-white/15 py-4 text-[clamp(1.5rem,3.4vw,2.75rem)] text-white first:pt-0" style={{ "--w": 95 } as React.CSSProperties}>
                {item}
              </li>
            ))}
          </ul>
        </section>

        {project.gallery?.map((shot) => (
          <Image key={shot.src} {...shot} alt={shot.alt} sizes="(min-width: 1280px) 1200px, 100vw" className="mt-16 h-auto w-full" />
        ))}

        <section className="grid gap-8 pt-28 lg:grid-cols-[1fr_2fr]">
          <h2 className="display text-4xl text-white">How I work</h2>
          <ol className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
            {designProcess.map((step) => (
              <li key={step.title}>
                <h3 className="text-xl font-medium" style={{ color }}>{step.title}</h3>
                <p className="mt-2 leading-relaxed text-gray-300">
                  {step.items.flatMap((g) => g.points).join(", ")}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {project.outcome && (
          <section className="grid gap-6 pt-28 lg:grid-cols-[1fr_2fr]">
            <h2 className="display text-4xl text-white">The outcome</h2>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-300">{project.outcome}</p>
          </section>
        )}
      </div>

      <Link
        href={`/case-studies/${next.slug}`}
        className="group mt-32 block px-6 py-20 lg:px-10"
        style={{ background: `color-mix(in oklab, ${next.color} 13%, #0a0a0a)` }}
      >
        <div className="mx-auto max-w-7xl">
          <p className="text-gray-300">Next project</p>
          <p className="display mt-3 flex items-center justify-between gap-6 text-[clamp(2.25rem,7vw,6rem)]" style={{ color: next.color }}>
            {next.title}
            <ArrowRight aria-hidden className="h-[0.8em] w-[0.8em] shrink-0 transition-transform group-hover:translate-x-3" />
          </p>
        </div>
      </Link>
    </article>
  );
}
