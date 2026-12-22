"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const services = [
  ["Product design", "Flows, wireframes and high-fidelity screens for complex business software."],
  ["UX research", "Interviews, personas and journey maps that show where the work gets stuck."],
  ["Design systems", "Shared components that keep large products consistent as they grow."],
  ["Enterprise UX", "ERP, HRMS, inventory, procurement and analytics dashboards."],
  ["Frontend", "The design, built in React, Next.js, TypeScript and Tailwind CSS."],
];

/** Type breathes: each name is widest as it crosses the middle of the screen. */
function Row({ name, detail }: { name: string; detail: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const near = useTransform(scrollYProgress, (p) => Math.max(0, 1 - Math.abs(p - 0.5) / 0.2));
  const width = useTransform(near, (n) => 50 + n * n * (3 - 2 * n) * 55);
  const color = useTransform(near, [0.45, 0.8], ["#0a0a0a", "#f0440a"]);
  return (
    <li ref={ref} className="grid gap-3 border-t border-black/15 py-7 md:py-9 lg:grid-cols-[1fr_300px] lg:items-center">
      <motion.h3 style={{ "--w": width, color } as never} className="display whitespace-nowrap text-[clamp(2.4rem,8.6vw,8.75rem)] !leading-[0.9] !tracking-[0.005em]">
        {name}
      </motion.h3>
      <p className="max-w-md text-lg leading-relaxed text-black/70">{detail}</p>
    </li>
  );
}

export default function Services() {
  return (
    <section className="relative z-10 overflow-hidden rounded-t-[36px] bg-white px-5 pb-28 pt-24 text-[#0a0a0a] md:rounded-t-[56px] lg:px-[3vw] lg:pb-40 lg:pt-36">
      <h2 className="mb-12 max-w-xl text-2xl font-medium leading-snug lg:mb-20 lg:text-3xl">
        Hire one person from the first interview to the last pull request.
      </h2>
      <ul>{services.map(([name, detail]) => <Row key={name} name={name} detail={detail} />)}</ul>
    </section>
  );
}
