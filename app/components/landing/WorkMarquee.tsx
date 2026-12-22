"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

/** Close-ups of real product screens: image, focal point, zoom. */
const crops: [string, string, number][] = [
  ["olelo", "72% 38%", 1.9],
  ["reelreview", "70% 45%", 1.8],
  ["workify", "78% 22%", 1.9],
  ["olelo", "62% 92%", 2.3],
  ["workify", "65% 52%", 2.1],
  ["reelreview", "98% 95%", 2.4],
  ["workify", "80% 92%", 2.1],
  ["olelo", "100% 60%", 2.4],
  ["reelreview", "60% 100%", 2.2],
];

function Row({ items, x }: { items: typeof crops; x: ReturnType<typeof useTransform<number, string>> }) {
  return (
    <motion.div style={{ x }} className="flex w-max gap-3 will-change-transform md:gap-4">
      {[...items, ...items].map(([name, at, zoom], i) => (
        <div key={i} className="relative h-[190px] w-[300px] shrink-0 overflow-hidden rounded-2xl bg-[#eee] md:h-[290px] md:w-[460px]">
          <Image
            src={`/images/thumbnails/${name}.png`} alt="" fill sizes="(min-width: 768px) 1000px, 640px"
            className="object-cover" style={{ transform: `scale(${zoom})`, transformOrigin: at }}
          />
        </div>
      ))}
    </motion.div>
  );
}

export default function WorkMarquee() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const right = useTransform(scrollYProgress, (v) => `${-42 + v * 34}%`);
  const left = useTransform(scrollYProgress, (v) => `${-6 - v * 34}%`);
  return (
    <section ref={ref} aria-hidden className="space-y-3 overflow-hidden bg-white py-16 md:space-y-4 md:py-28">
      <Row items={crops.slice(0, 5)} x={right} />
      <Row items={crops.slice(4)} x={left} />
    </section>
  );
}
