"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { profile, services } from "@/app/src/data/profile";

/** Writes the visitor's first email for them. It opens in their own mail app, so nothing is stored here. */
export default function ContactComposer() {
  const [picked, setPicked] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const toggle = (s: string) => setPicked((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  const subject = picked.length ? `Project: ${picked.join(", ")}` : "Hello from your portfolio";
  const body = `Hi Robin,\n\n${note || "I'd like to talk about a project."}\n\n${name}`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const field = "w-full border-b border-white/25 bg-transparent py-3 text-xl text-white placeholder:text-gray-500 focus:border-[#ff5a1f]";

  return (
    <div className="mx-auto max-w-7xl px-6 pb-32 pt-36 lg:px-10 lg:pt-44">
      <h1 className="display max-w-5xl text-[clamp(3rem,10vw,9.5rem)] text-white" style={{ "--w": 75 } as React.CSSProperties}>
        What needs untangling?
      </h1>

      <div className="mt-20 grid gap-16 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
        <div>
          <fieldset>
            <legend className="text-lg text-gray-300">Pick anything that fits</legend>
            <div className="mt-5 flex flex-wrap gap-4">
              {services.map((s) => {
                const on = picked.includes(s);
                return (
                  <button
                    key={s} type="button" aria-pressed={on} onClick={() => toggle(s)}
                    className={`px-5 py-3 text-lg ${on ? "selected bg-[#ff5a1f]/20 text-white" : "bg-white/[0.07] text-gray-300 hover:bg-white/15"}`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-12 space-y-8">
            <label className="block">
              <span className="text-gray-300">Your name</span>
              <input className={field} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </label>
            <label className="block">
              <span className="text-gray-300">What are you working on?</span>
              <textarea className={`${field} resize-y`} rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
          </div>

          <a href={mailto} className="mt-10 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 text-lg font-medium text-black">
            Open in your email app <ArrowUpRight size={20} aria-hidden />
          </a>
        </div>

        <address className="space-y-9 not-italic">
          <div>
            <p className="text-gray-400">Email</p>
            <button type="button" onClick={copy} className="mt-1 flex items-center gap-3 text-left text-lg text-white hover:text-[#ff8a4d]">
              <span className="break-all">{profile.email}</span>
              {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
              <span className="sr-only">Copy email address</span>
            </button>
            <p role="status" className="h-5 text-sm text-gray-400">{copied ? "Copied" : ""}</p>
          </div>
          <div>
            <p className="text-gray-400">Phone</p>
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="mt-1 block text-lg text-white hover:text-[#ff8a4d]">{profile.phone}</a>
          </div>
          <div>
            <p className="text-gray-400">Based in</p>
            <p className="mt-1 text-lg text-white">{profile.location}</p>
          </div>
          <div className="flex gap-6 text-lg">
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ff8a4d]">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#ff8a4d]">GitHub</a>
          </div>
        </address>
      </div>
    </div>
  );
}
