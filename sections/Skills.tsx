"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import Marquee from "@/components/ui/Marquee";
import { skillGroups } from "@/lib/data";

const ALL = skillGroups.flatMap((g) => g.items);

export default function Skills() {
  return (
    <section id="skills" className="relative overflow-hidden py-[clamp(88px,12vw,158px)]">
      <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow number="03" className="mb-8">
            Stack
          </Eyebrow>
        </Reveal>

        <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
          <WordsReveal
            as="h2"
            text="Tools, languages and systems I build with."
            className="font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.08] tracking-tight text-gradient"
            stagger={0.05}
          />
          <Reveal delay={0.3} y={20}>
            <p className="max-w-md text-[15px] leading-relaxed text-ink-mute lg:justify-self-end">
              A polyglot stack tuned for shipping AI products end-to-end — from
              retrieval pipelines to immersive frontends.
            </p>
          </Reveal>
        </div>

        {/* Skill grid */}
        <div className="mt-14 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={0.06 * gi} y={24}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-3xl border border-line-border bg-white/60 p-7 backdrop-blur-md transition-shadow duration-500 hover:shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{group.label}</span>
                  <span className="font-mono text-[11px] text-ink-mute">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-line-border bg-white/70 px-3 py-1.5 text-[13px] text-ink-soft transition-colors hover:border-accent-blue/40 hover:bg-accent-blue/[0.06] hover:text-ink"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-accent-blue/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-7 bottom-0 h-px bg-gradient-to-r from-transparent via-accent-blue/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Marquee strip */}
        <div className="mt-14 border-y border-line-border py-7 mask-fade-y">
          <Marquee speed={45}>
            {ALL.map((s) => (
              <span
                key={s}
                className="font-display text-[clamp(20px,2.4vw,32px)] font-medium text-ink/70"
              >
                {s} <span className="text-accent-blue">·</span>
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
