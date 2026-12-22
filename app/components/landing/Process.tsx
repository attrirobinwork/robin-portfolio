"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { designProcess } from "@/app/src/data/process";

/** Vertical scroll drives a sideways walk through the process. */
export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => `calc(${-p * 100}% + ${p * 100}vw)`);
  return (
    <section ref={ref} className="relative h-[360vh] bg-[#ff5414] text-[#0a0a0a] motion-reduce:h-auto">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden motion-reduce:static motion-reduce:h-auto motion-reduce:overflow-x-auto motion-reduce:py-24">
        <h2 className="sr-only">How I work</h2>
        <motion.ol style={{ x }} className="flex w-max items-end gap-[9vw] px-5 will-change-transform motion-reduce:!transform-none lg:px-[3vw]">
          {designProcess.map((step) => (
            <li key={step.title} className="shrink-0">
              <h3 className="display text-[min(30vw,46svh)] !font-extrabold !leading-[0.8] !tracking-[0]" style={{ "--w": 55 } as React.CSSProperties}>
                {step.title}
              </h3>
              <p className="mt-10 max-w-[min(30rem,80vw)] text-xl font-medium leading-snug lg:text-2xl lg:leading-snug">
                {step.items.flatMap((g) => g.points).join(", ")}
              </p>
            </li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
