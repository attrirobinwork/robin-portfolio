"use client";

import Link from "next/link";
import { Download } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";

const navItems = [
  {
    label: "Work",
    href: "#portfolio",
  },
  {
    label: "Experience",
    href: "#experience",
  },
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  return (
    <motion.header
      initial={{
        y: -50,
        opacity: 0,
      }}
      animate={{
        y: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        fixed
        top-0
        left-0
        right-0
        z-50
      "
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-6">

        <div
          className="
            flex
            items-center
            justify-between
            rounded-2xl
            border
            border-white/10
            bg-black/60
            backdrop-blur-xl
            px-6
            py-4
          "
        >
          {/* Logo */}

          <Link href="/" className="flex items-center gap-3">
            {/* <div
              className="
                w-10
                h-10
                rounded-xl
                bg-white
                text-black
                flex
                items-center
                justify-center
                font-bold
              "
            >
              RS
            </div>

            <div>
              <h3 className="text-white font-semibold">
                Robin Sharma
              </h3>

              <p className="text-xs text-gray-500">
                Product Designer
              </p>
            </div> */}
              <Image src="/images/logos/logo.png" alt="Logo" width={120} height={60} className=""/>
          </Link>

          {/* Desktop Menu */}

          <nav className="hidden md:flex items-center gap-10">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="
                  text-gray-400
                  hover:text-white
                  transition-all
                "
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Resume Button */}

          <a
            href="/resume/Robin-Sharma-Resume.pdf"
            target="_blank"
            className="
              hidden
              md:flex
              items-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-white
              text-black
              font-medium
            "
          >
            Resume
            <Download size={16} />
          </a>

          {/* Mobile Menu */}

          <button
            className="
              md:hidden
              text-white
            "
          >
            ☰
          </button>
        </div>

      </div>
    </motion.header>
  );
}