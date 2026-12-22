"use client";

import Image from "next/image";
import Link from "next/link";
import { animate, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import { ramp } from "@/app/src/lib/utils";

const word = "display absolute top-[15svh] text-[min(19vw,50svh)] !font-extrabold !leading-[0.8] !tracking-[0.012em] lg:top-[17svh]";
const figure = "absolute bottom-0 left-1/2 aspect-[1028/1161] h-[74svh] max-w-none -translate-x-[46%] lg:h-[84svh]";
const primary = "inline-flex items-center gap-2 rounded-full px-7 py-4 font-medium";

/**
 * One portrait, two worlds. The orange "design" scene sits underneath and the white
 * "build" scene is cut along a slanted seam that follows the cursor, then sweeps across on scroll.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const still = useMotionValue(0);
  const p = useTransform(() => (still.get() ? 0 : scrollYProgress.get()));

  const intro = useMotionValue(112);
  const lean = useSpring(0, { stiffness: 60, damping: 18 });
  const seam = useTransform(() => {
    const k = ramp(p.get(), 0.08, 0.72);
    const eased = k * k * (3 - 2 * k);
    return (intro.get() + lean.get()) * (1 - eased) - 12 * eased;
  });
  const top = useTransform(seam, (v) => v + 5);
  const bottom = useTransform(seam, (v) => v - 5);
  const clipPath = useMotionTemplate`polygon(${top}% 0%, 101% 0%, 101% 101%, ${bottom}% 101%)`;

  const drift = useTransform(lean, (v) => v * -0.9);
  const zoom = useTransform(p, (v) => 1 + ramp(v, 0, 0.8) * 0.1);
  const designX = useTransform(p, (v) => `${ramp(v, 0.05, 0.7) * -30}vw`);
  const buildWidth = useTransform(p, (v) => 68 + ramp(v, 0.15, 0.8) * 76);
  const later = useTransform(p, (v) => ramp(v, 0.6, 0.76));
  const laterY = useTransform(later, (v) => (1 - v) * 40);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      still.set(1);
      intro.set(50);
      return;
    }
    const controls = animate(intro, 50, { duration: 1.5, delay: 0.35, ease: [0.7, 0, 0.15, 1] });
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") lean.set((e.clientX / window.innerWidth - 0.5) * 22);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      controls.stop();
      window.removeEventListener("pointermove", move);
    };
  }, [intro, lean, still]);

  const portrait = (build: boolean) => (
    <motion.div style={{ x: drift, scale: zoom }} className="absolute inset-0 origin-bottom">
      <div className={figure}>
        <Image
          src="/images/robin-cut.webp" alt={build ? "" : "Robin Sharma"} fill preload={!build} loading={build ? "eager" : undefined}
          sizes="(min-width: 1024px) 75vh, 66vh" className={build ? "object-contain grayscale" : "object-contain"}
        />
        {!build && <div aria-hidden className="rim absolute inset-0" />}
      </div>
    </motion.div>
  );

  return (
    <section ref={section} className="relative h-[260vh] motion-reduce:h-svh">
      <div className="sticky top-0 h-svh min-h-[600px] overflow-hidden bg-[#ff5414]">
        {/* Design */}
        <div className="ember absolute inset-0">
          <motion.p aria-hidden style={{ x: designX, "--w": 50 } as never} className={`${word} left-[3vw] text-white`}>DESIGN</motion.p>
          {portrait(false)}
          <div className="absolute bottom-[9svh] left-[3vw] hidden w-[23vw] max-w-[330px] lg:block">
            <h1 className="text-[clamp(1.25rem,1.75vw,1.75rem)] font-medium leading-snug text-white">
              I&apos;m Robin Sharma. I design enterprise products people can actually use.
            </h1>
            <Link href="/work" className={`${primary} mt-7 bg-white text-[#0a0a0a]`}>
              See the work <ArrowRight size={18} aria-hidden />
            </Link>
          </div>
        </div>

        {/* Build */}
        <motion.div style={{ clipPath }} className="absolute inset-0 bg-white">
          <motion.p aria-hidden style={{ "--w": buildWidth } as never} className={`${word} right-[3vw] whitespace-nowrap text-[#0a0a0a]`}>BUILD</motion.p>
          {portrait(true)}
          <div className="absolute bottom-[9svh] right-[3vw] hidden w-[19vw] max-w-[270px] text-[#0a0a0a] lg:block">
            <p className="text-[clamp(1.25rem,1.75vw,1.75rem)] font-medium leading-snug">Then I build the frontend myself.</p>
            <p className="mt-4 text-black/70">React, Next.js, TypeScript and Tailwind CSS</p>
          </div>
          <motion.dl style={{ opacity: later, y: laterY }} className="absolute bottom-[9svh] left-[3vw] hidden space-y-5 text-[#0a0a0a] lg:block motion-reduce:!hidden">
            {[["9+", "years of experience"], ["50+", "projects delivered"], ["7+", "industries"]].map(([n, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-black/70">{label}</dt>
                <dd className="display text-5xl" style={{ "--w": 70 } as React.CSSProperties}>{n}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Small screens: one caption across both worlds, on the dark of the jacket */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/80 to-transparent px-5 pb-8 pt-32 lg:hidden">
          <h1 className="max-w-sm text-2xl font-medium leading-snug text-white">
            I&apos;m Robin Sharma. I design enterprise products, then build the frontend myself.
          </h1>
          <Link href="/work" className={`${primary} mt-5 bg-white text-[#0a0a0a]`}>
            See the work <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
