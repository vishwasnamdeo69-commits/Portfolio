"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import { achievements } from "@/lib/data";

export default function Achievements() {
  return (
    <section className="relative py-[clamp(88px,12vw,158px)]">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow number="04" className="mb-8">
            Recognition
          </Eyebrow>
        </Reveal>

        <div className="mb-16 grid items-end gap-8 lg:grid-cols-2">
          <WordsReveal
            as="h2"
            text="Moments where the work travelled outside the lab."
            className="font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.08] tracking-tight text-gradient"
            stagger={0.05}
          />
          <Reveal delay={0.3}>
            <p className="max-w-sm text-[14px] leading-relaxed text-ink-mute lg:justify-self-end">
              Hackathons, research and writing recognitions — a partial trail of
              what gets shipped between semesters.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[14px] top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-line-border to-transparent lg:left-1/2" />

          <div className="flex flex-col gap-8">
            {achievements.map((a, i) => {
              const right = i % 2 === 1;
              return (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.9,
                    delay: i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative grid grid-cols-[36px_1fr] gap-4 lg:grid-cols-2 lg:gap-12"
                >
                  {/* Node */}
                  <div className="relative flex justify-start lg:absolute lg:left-1/2 lg:-translate-x-1/2">
                    <span className="relative grid h-7 w-7 place-items-center rounded-full bg-white shadow ring-1 ring-line-border">
                      <span className="h-2.5 w-2.5 rounded-full bg-accent-blue shadow-[0_0_20px_rgba(79,124,255,0.6)]" />
                      <span className="absolute inset-0 animate-pulse2 rounded-full bg-accent-blue/20" />
                    </span>
                  </div>

                  {/* Content */}
                  <div
                    className={`lg:col-span-1 ${
                      right ? "lg:col-start-2 lg:pl-6" : "lg:col-start-1 lg:pr-6 lg:text-right"
                    }`}
                  >
                    <div className="glass-soft inline-block rounded-2xl p-5">
                      <div className="font-mono text-[11px] tracking-widest2 text-ink-mute">
                        {a.year}
                      </div>
                      <div className="mt-2 font-display text-[20px] font-semibold tracking-tight text-gradient">
                        {a.title}
                      </div>
                      
                      <p className="mt-2 max-w-lg whitespace-pre-line text-[14px] leading-relaxed text-ink-mute">
                        {a.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
