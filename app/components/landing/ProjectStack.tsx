"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { projects, type Project } from "@/app/src/data/projects";
import { ramp } from "@/app/src/lib/utils";
import ProjectVisual from "../work/ProjectVisual";

const featured = projects.filter((p) => p.image);

/** Cards pin and pile up; each one sinks back as the next lands on it. */
function Card({ project, index, progress }: { project: Project; index: number; progress: MotionValue<number> }) {
  const depth = featured.length - 1 - index;
  const start = index / featured.length;
  const scale = useTransform(progress, (p) => 1 - depth * 0.045 * ramp(p, start, 1));
  const dim = useTransform(progress, (p) => (depth ? 0.55 * ramp(p, start + 0.12, start + 0.42) : 0));

  return (
    <li className="sticky top-[12svh] pb-[7vh] motion-reduce:static" style={{ paddingTop: index * 22 }}>
      <motion.div style={{ scale }} className="relative origin-top overflow-hidden rounded-[28px] md:rounded-[40px]">
        <Link href={`/case-studies/${project.slug}`} className="group block" style={{ background: project.color }}>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4 px-5 pb-5 pt-6 text-[#0a0a0a] md:px-9 md:pb-7 md:pt-8">
            <h3 className="display text-[clamp(2.5rem,7.5vw,7.5rem)] !leading-[0.85]" style={{ "--w": 75 } as React.CSSProperties}>{project.title}</h3>
            <p className="flex items-center gap-3 text-lg font-medium">
              Case study
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#0a0a0a] text-white transition-transform duration-300 group-hover:translate-x-1.5">
                <ArrowRight size={20} aria-hidden />
              </span>
            </p>
          </div>
          <div className="px-3 pb-3 md:px-5 md:pb-5">
            <div className="h-[34svh] overflow-hidden rounded-[18px] md:h-[56svh] md:rounded-[26px]">
              <div className="h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                <ProjectVisual project={project} sizes="(min-width: 1500px) 1400px, 100vw" />
              </div>
            </div>
          </div>
        </Link>
        <motion.div aria-hidden style={{ opacity: dim }} className="pointer-events-none absolute inset-0 bg-[#0a0a0a]" />
      </motion.div>
    </li>
  );
}

export default function ProjectStack() {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <section className="bg-[#0a0a0a] px-3 pb-16 md:px-[3vw]">
      <h2 className="sr-only">Selected work</h2>
      <ul ref={ref}>
        {featured.map((p, i) => <Card key={p.slug} project={p} index={i} progress={scrollYProgress} />)}
      </ul>
      <div className="flex justify-center py-12">
        <Link href="/work" className="inline-flex items-center gap-2 rounded-full border border-white/30 px-8 py-4 text-lg text-white transition-colors hover:border-white hover:bg-white hover:text-[#0a0a0a]">
          All {projects.length} projects <ArrowRight size={18} aria-hidden />
        </Link>
      </div>
    </section>
  );
}
