"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { profile } from "@/app/src/data/profile";
import Magnet from "../motion/Magnet";

/** The lights come up behind Robin as the page ends. */
export default function Finale() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const glow = useTransform(p, (v) => 0.15 + v * 0.85);
  const rise = useTransform(p, (v) => `${(1 - v) * 24}%`);
  const width = useTransform(p, (v) => 50 + v * 50);
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#0a0a0a] pt-28 lg:min-h-svh lg:pt-0">
      <motion.div aria-hidden style={{ opacity: glow }} className="ember-night absolute inset-0" />
      <div className="relative z-10 px-5 lg:flex lg:min-h-svh lg:max-w-[56%] lg:flex-col lg:justify-center lg:px-[3vw]">
        <motion.h2 style={{ "--w": width } as never} className="display text-[clamp(3.25rem,8vw,8.5rem)] !leading-[0.88] text-white">
          Bring me the messy one
        </motion.h2>
        <p className="mt-7 max-w-md text-lg leading-relaxed text-white/85">
          The product with too many screens, steps and spreadsheets. That&apos;s where I do my best work.
        </p>
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
          <Magnet>
            <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-5 text-lg font-medium text-[#0a0a0a]">
              Start a project <ArrowRight size={20} aria-hidden />
            </Link>
          </Magnet>
          <a href={`mailto:${profile.email}`} className="text-lg text-white underline decoration-white/40 underline-offset-8 hover:decoration-white">{profile.email}</a>
        </div>
      </div>
      <motion.div style={{ y: rise }} className="relative mt-10 aspect-[1205/1117] w-[118%] max-w-none lg:absolute lg:bottom-0 lg:right-[-3vw] lg:mt-0 lg:h-[88svh] lg:w-auto">
        <Image src="/images/robinabout-cut.webp" alt="Robin Sharma, seated, hand on chin" fill sizes="(min-width: 1024px) 60vw, 118vw" className="object-contain object-bottom" />
      </motion.div>
    </section>
  );
}
