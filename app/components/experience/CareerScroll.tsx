"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { experiences } from "@/app/src/data/experience";

const jobs = [...experiences].reverse();
const startYear = (range: string) => Number(range.match(/\d{4}/)![0]);
const firstYear = startYear(jobs[0].year);

/** The year is pinned and counts up, widening as the career grows. */
export default function CareerScroll() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 60%", "end 60%"] });
  const [year, setYear] = useState(firstYear);
  const width = useTransform(scrollYProgress, [0, 1], [50, 120]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const at = Math.max(0, p * jobs.length);
    const i = Math.min(jobs.length - 1, Math.floor(at));
    const from = startYear(jobs[i].year);
    const to = i + 1 < jobs.length ? startYear(jobs[i + 1].year) : new Date().getFullYear();
    setYear(Math.round(from + (to - from) * (at - i)));
  });

  return (
    <div className="mx-auto max-w-7xl px-6 pb-32 pt-36 lg:px-10 lg:pt-44">
      <h1 className="display max-w-4xl text-[clamp(3rem,8.5vw,8rem)] text-white" style={{ "--w": 75 } as React.CSSProperties}>
        From the help desk to the design system
      </h1>
      <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
        I began by fixing enterprise software for the people stuck using it. Now I design it.
      </p>

      <div className="mt-24 grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div aria-hidden className="pointer-events-none sticky top-24 z-10 h-fit self-start bg-[#0a0a0a]/90 py-3 lg:top-[38vh] lg:bg-transparent">
          <motion.p
            style={{ "--w": width } as never}
            className="display text-[5.5rem] tabular-nums text-[#ff5a1f] lg:text-[clamp(8rem,13vw,12rem)]"
          >
            {year}
          </motion.p>
        </div>

        <ol ref={list} className="space-y-24 lg:space-y-[34vh] lg:pb-[20vh] lg:pt-[12vh]">
          {jobs.map((job) => (
            <li key={job.year}>
              <div className="flex items-center gap-4">
                <Image src={job.logo} alt="" width={52} height={52} className="rounded-lg bg-white object-contain p-1" />
                <div>
                  <p className="text-white">{job.company}</p>
                  <p className="text-sm text-gray-400">{job.year}, {job.location}</p>
                </div>
              </div>
              <h2 className="display mt-6 text-3xl text-white lg:text-4xl">{job.title}</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-gray-300">{job.description}</p>
              <p className="mt-4 max-w-xl text-gray-400">{job.skills.join(", ")}</p>
              {job.website !== "#" && (
                <a href={job.website} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-[#ff8a4d] hover:text-white">
                  Visit {job.company} <ArrowUpRight size={16} aria-hidden />
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
