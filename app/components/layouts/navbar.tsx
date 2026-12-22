"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import { profile } from "@/app/src/data/profile";
import { cn } from "@/app/src/lib/utils";

const navItems = [
  { label: "Work", href: "/work" },
  { label: "Experience", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setCompact(y > 160 && y > (scrollY.getPrevious() ?? 0)));
  const isActive = (href: string) =>
    pathname.startsWith(href) || (href === "/work" && pathname.startsWith("/case-studies"));

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-x-0 top-0 z-40"
    >
      <div className="mx-auto max-w-5xl px-3 pt-3 lg:pt-4">
        <div className="rounded-[26px] bg-[#0a0a0a]">
          <div className="flex min-h-[60px] items-center justify-between py-2 pl-5 pr-2.5">
            <Link href="/" onClick={() => setOpen(false)} className="py-1">
              <Logo compact={compact && !open} />
            </Link>

            <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-[15px] transition-colors",
                    isActive(item.href) ? "bg-white/10 text-white" : "text-gray-400 hover:text-white",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {profile.resume && (
              <a
                href={profile.resume}
                download
                className="hidden items-center gap-2 rounded-full bg-white px-5 py-2.5 font-medium text-black lg:flex"
              >
                Resume
                <Download size={16} aria-hidden />
              </a>
            )}

            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center text-white lg:hidden"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>

          {open && (
            <nav id="mobile-menu" aria-label="Main" className="border-t border-white/10 p-3 lg:hidden">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "display block rounded-xl px-3 py-3 text-2xl",
                    isActive(item.href) ? "bg-white/10 text-white" : "text-gray-300",
                  )}
                >
                  {item.label}
                </Link>
              ))}
              {profile.resume && (
                <a href={profile.resume} download className="mt-2 flex items-center gap-2 px-3 py-3 text-gray-300">
                  Download resume <Download size={16} aria-hidden />
                </a>
              )}
            </nav>
          )}
        </div>
      </div>
    </motion.header>
  );
}
