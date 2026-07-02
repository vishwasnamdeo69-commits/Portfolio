"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import { aboutCopy, stats } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative py-[clamp(88px,12vw,158px)]">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow number="01" className="mb-8">
            About
          </Eyebrow>
        </Reveal>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-[4.25rem]">
          <div className="lg:col-span-7">
            <WordsReveal
              as="h2"
              text="An engineer obsessed with the seam where deep AI meets immersive product feel."
              className="font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.08] tracking-tight text-gradient"
              stagger={0.05}
            />

            <Reveal delay={0.3} y={20}>
              <p className="mt-8 max-w-[640px] text-[16px] leading-relaxed text-ink-mute">
                {aboutCopy.intro}
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-3">
              {aboutCopy.bullets.map((b, i) => (
                <Reveal key={b} delay={0.1 * i} y={16}>
                  <li className="flex items-start gap-3 text-[15px] text-ink-soft">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-blue" />
                    {b}
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 flex flex-col gap-4 lg:-mt-2">
              <div className="grid grid-cols-2 gap-4">
                {stats.map((s, i) => (
                  <Reveal key={s.label} delay={0.1 * i} y={20}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="glass-soft group relative overflow-hidden rounded-2xl p-5"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <div className="relative">
                        <div className="font-display text-[clamp(28px,3vw,42px)] font-semibold tracking-tight text-gradient">
                          {s.value}
                        </div>
                        <div className="mt-1 text-[12px] uppercase tracking-widest2 text-ink-mute">
                          {s.label}
                        </div>
                      </div>
                      <div className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full bg-accent-blue/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                    </motion.div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={0.45} y={20}>
                <div className="glass-soft relative overflow-hidden rounded-2xl">
                  <div className="relative aspect-[3/4] w-full">
                    <Image
                      src="/images/profile.jpeg"
                      alt="Vishwas Namdeo"
                      fill
                      sizes="(max-width: 1024px) 100vw, 38vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
