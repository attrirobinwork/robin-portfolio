"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { ramp } from "@/app/src/lib/utils";

const text =
  "I started on an enterprise help desk, fixing software for the people stuck using it. Now I design the ERP, HR, logistics and pharma systems those people open every morning.";
const words = text.split(" ");

function Word({ children, at, progress }: { children: string; at: number; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, (p) => 0.16 + 0.84 * ramp(p, at, at + 0.08));
  return <motion.span style={{ opacity }} className="motion-reduce:!opacity-100">{children} </motion.span>;
}

/** Lights up word by word as it is read. */
export default function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  return (
    <section className="bg-[#0a0a0a] px-5 py-32 lg:px-[3vw] lg:py-56">
      <p ref={ref} className="mx-auto max-w-[1300px] text-[clamp(1.9rem,4.9vw,5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-white">
        {words.map((w, i) => (
          <Word key={i} at={(i / words.length) * 0.92} progress={scrollYProgress}>{w}</Word>
        ))}
      </p>
    </section>
  );
}
