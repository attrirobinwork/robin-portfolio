import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile } from "@/app/src/data/profile";
import Logo from "./Logo";

const link = "inline-flex items-center gap-1 py-1 text-white hover:text-[#ff8a4d]";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] px-5 pb-24 pt-14 lg:px-[3vw] lg:pb-14">
      <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
        <Link href="/"><Logo /></Link>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-2">
          <Link href="/work" className={link}>Work</Link>
          <Link href="/experience" className={link}>Experience</Link>
          <Link href="/about" className={link}>About</Link>
          <Link href="/contact" className={link}>Contact</Link>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className={link}>LinkedIn <ArrowUpRight size={16} aria-hidden /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" className={link}>GitHub <ArrowUpRight size={16} aria-hidden /></a>
        </nav>
        <p className="text-gray-400 lg:pr-40">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
