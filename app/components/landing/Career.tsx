import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { experiences } from "@/app/src/data/experience";

export default function Career() {
  return (
    <section className="bg-[#0a0a0a] px-5 py-28 lg:px-[3vw] lg:py-40">
      <div className="grid gap-14 lg:grid-cols-[1fr_1.7fr] lg:gap-20">
        <div className="lg:sticky lg:top-36 lg:self-start">
          <h2 className="display text-[clamp(2.75rem,6vw,6rem)] text-white" style={{ "--w": 70 } as React.CSSProperties}>Where I&apos;ve worked</h2>
          <Link href="/experience" className="mt-8 inline-flex items-center gap-2 text-lg text-[#ff8a4d] hover:text-white">
            The full story <ArrowRight size={18} aria-hidden />
          </Link>
        </div>
        <ol>
          {experiences.map((job) => (
            <li key={job.year} className="group grid grid-cols-[56px_1fr] gap-x-5 border-t border-white/15 py-8 last:border-b">
              <Image src={job.logo} alt="" width={56} height={56} className="rounded-xl bg-white object-contain p-1.5" />
              <div className="flex flex-wrap justify-between gap-x-8 gap-y-1">
                <div>
                  <h3 className="text-xl font-medium text-white lg:text-2xl">{job.title}</h3>
                  <p className="mt-1 text-gray-400">{job.company}</p>
                </div>
                <p className="text-gray-400">{job.year}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
