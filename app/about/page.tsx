import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { designProcess } from "@/app/src/data/process";
import { profile, skills } from "@/app/src/data/profile";

export const metadata: Metadata = {
  title: "About",
  description: "Robin Sharma is a senior product designer and frontend developer in Mohali, Punjab.",
};

const wide = { "--w": 75 } as React.CSSProperties;

export default function AboutPage() {
  return (
    <div className="pt-36 lg:pt-44">
      <section className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:px-10">
        <div className="self-center">
          <h1 className="display text-[clamp(2.75rem,6vw,5.75rem)] text-white" style={wide}>
            I design it, then I build it
          </h1>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-gray-300">
            <p>
              I&apos;m Robin, a {profile.role.toLowerCase()} in {profile.location}. My journey started at
              HCL Technologies, where I learned how enterprise systems work and where they let people down.
            </p>
            <p>
              From there I moved through graphic design and web design into UI/UX. Today I help businesses
              simplify complex workflows across ERP, HRMS, logistics, healthcare, pharma and SaaS.
            </p>
          </div>
        </div>
        <div className="ember overflow-hidden rounded-[28px] pt-12 md:rounded-[40px]">
          <Image
            src="/images/robinabout-cut.webp" alt="Robin Sharma" width={1205} height={1117} loading="eager"
            sizes="(min-width: 1024px) 45vw, 100vw" className="h-auto w-full"
          />
        </div>
      </section>

      <section className="mt-32 bg-[#ededed] py-24 text-[#0a0a0a]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <h2 className="display max-w-3xl text-[clamp(2.25rem,5vw,4.5rem)]" style={wide}>How a product gets made</h2>
          <ol className="mt-14">
            {designProcess.map((step, i) => (
              <li key={step.title} className="grid gap-3 border-t border-black/20 py-7 md:grid-cols-[1fr_1.4fr] md:items-baseline">
                <h3 className="display text-4xl md:text-5xl" style={{ "--w": 60 + i * 20 } as React.CSSProperties}>{step.title}</h3>
                <p className="text-lg leading-relaxed text-black/75">{step.items.flatMap((g) => g.points).join(", ")}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-28 lg:px-10">
        <h2 className="display text-[clamp(2.25rem,5vw,4.5rem)] text-white" style={wide}>What I bring</h2>
        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <h3 className="text-xl font-medium text-[#ff8a4d]">{group}</h3>
              <ul className="mt-5 space-y-2.5 text-lg text-gray-300">
                {items.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <Link href="/experience" className="mt-16 inline-flex items-center gap-2 text-lg text-white underline decoration-white/40 underline-offset-8 hover:decoration-white">
          See where I&apos;ve worked <ArrowRight size={18} aria-hidden />
        </Link>
      </section>
    </div>
  );
}
