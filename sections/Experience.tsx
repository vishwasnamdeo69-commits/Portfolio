"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import { experience } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function Experience() {
  return (
    <section className="relative py-[clamp(88px,12vw,158px)]">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow number="05" className="mb-8">
            Experience
          </Eyebrow>
        </Reveal>

        <WordsReveal
          as="h2"
          text="Professional experiences that shaped my engineering journey."
          className="font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.08] tracking-tight text-gradient max-w-3xl"
          stagger={0.05}
        />

        <div className="mt-14 grid gap-6">
          {experience.map((e, i) => (
            <motion.article
              key={e.role}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{
                duration: 0.9,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative grid grid-cols-1 gap-6 rounded-3xl border border-line-border bg-white/60 p-8 backdrop-blur-md transition-all duration-500 hover:shadow-card md:grid-cols-[200px_1fr_auto]"
            >
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 rounded-full bg-accent-blue shadow-[0_0_18px_rgba(79,124,255,0.6)]" />
                <div>
                  <div className="font-mono text-[11px] tracking-widest2 text-ink-mute">
                    {e.period}
                  </div>
                  <div className="mt-1 font-display text-[14px] font-medium text-ink-soft">
                    {e.company}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-display text-[clamp(22px,2.4vw,30px)] font-semibold leading-tight tracking-tight text-gradient">
                  {e.role}
                </h3>
                <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-ink-mute">
                  {e.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {e.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-full border border-line-border bg-white/80 px-3 py-1 text-[12px] font-medium text-ink-soft"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <a
              href={e.link}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden self-start text-ink-mute transition-colors group-hover:text-ink hover:scale-110 md:block"
              aria-label={`Open ${e.company}`}
              >
                <ArrowUpRight size={20} />
              </a>


              <div className="pointer-events-none absolute -bottom-12 -right-12 h-40 w-40 rounded-full bg-accent-blue/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
