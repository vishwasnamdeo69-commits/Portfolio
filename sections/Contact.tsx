"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Copy, Check } from "lucide-react";
import { useState } from "react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import MagneticButton from "@/components/ui/MagneticButton";
import { contactEmail, socials } from "@/lib/data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  return (
    <section id="contact" className="relative pb-28 pt-[clamp(88px,12vw,158px)]">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <Reveal>
          <Eyebrow number="06" className="mb-8">
            Get in touch
          </Eyebrow>
        </Reveal>

        <div className="relative overflow-hidden rounded-[36px] border border-line-border bg-white/55 p-8 backdrop-blur-xl sm:p-12 lg:p-16">
          {/* Decorative grid */}
          <div className="absolute inset-0 bg-grid-fine opacity-50 mask-fade-y" />
          <div className="absolute -top-32 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(79,124,255,0.18),transparent_70%)] blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <WordsReveal
                as="h2"
                text="Let's build something genuinely intelligent."
                className="font-display text-[clamp(34px,4.8vw,72px)] font-semibold leading-[0.98] tracking-tight text-gradient"
                stagger={0.07}
              />
              <Reveal delay={0.3} y={20}>
                <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-ink-mute">
                  Open to internships, founding-engineer roles, AI product
                  collaborations and ambitious civic-tech projects in 2026.
                </p>
              </Reveal>

              <Reveal delay={0.4} y={20}>
                <div className="mt-10 flex flex-wrap items-center gap-3">
                  <MagneticButton href={`mailto:${contactEmail}`} variant="primary">
                    Email me
                    <ArrowUpRight size={16} />
                  </MagneticButton>
                  <button
                    onClick={copy}
                    className="group inline-flex items-center gap-2 rounded-full border border-line-border bg-white/70 px-5 py-3.5 text-[13px] font-medium text-ink-soft backdrop-blur-md transition-colors hover:border-ink/20 hover:text-ink"
                  >
                    <span className="font-mono">{contactEmail}</span>
                    {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.5}>
                <div className="grid gap-3">
                  {socials.map((s, i) => (
                    <motion.a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="group flex items-center justify-between rounded-2xl border border-line-border bg-white/70 px-5 py-4 backdrop-blur-md transition-colors hover:border-accent-blue/40 hover:bg-white"
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0c0f1c] text-white">
                          <s.Icon size={15} />
                        </span>
                        <div>
                          <div className="font-display text-[15px] font-medium text-ink">
                            {s.label}
                          </div>
                          <div className="font-mono text-[11px] text-ink-mute">
                            {s.href.replace(/^https?:\/\//, "").replace(/^mailto:/, "")}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight
                        size={16}
                        className="text-ink-mute transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    </motion.a>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <Reveal delay={0.3}>
          <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-line-border pt-8 text-[12px] text-ink-mute sm:flex-row">
            <div className="flex items-center gap-2 font-mono tracking-widest2">
              <span className="grid h-5 w-5 place-items-center rounded-sm bg-[#0c0f1c] text-[9px] font-semibold text-white">
                VN
              </span>
              Vishwas Namdeo · © {new Date().getFullYear()}
            </div>
            <div className="font-mono tracking-widest2">
              Built with Next.js · Framer Motion · Lenis
            </div>
          </footer>
        </Reveal>
      </div>
    </section>
  );
}
