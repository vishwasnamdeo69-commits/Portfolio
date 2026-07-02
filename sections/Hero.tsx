"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import PixelField from "@/components/effects/PixelField";
import MagneticButton from "@/components/ui/MagneticButton";
import HeroNameReveal from "@/components/ui/HeroNameReveal";
import { hero } from "@/lib/data";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden pt-16"
    >
      <PixelField cols={11} rows={6} />

      <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        {/* Top status row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="mx-auto mb-9 flex w-fit items-center gap-3 rounded-full bg-white/60 px-4 py-2 text-[12px] font-medium tracking-wide text-ink-soft shadow-sm backdrop-blur-md ring-1 ring-black/[0.04]"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/60" />
            <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span>{hero.available}</span>
          <span className="h-3 w-px bg-black/10" />
          <span className="text-ink-mute">{hero.location}</span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-x-hidden text-center">
          <HeroNameReveal
            text={hero.name}
            className="font-display whitespace-nowrap text-[clamp(56px,11vw,170px)] font-semibold leading-[0.92] tracking-tightest text-gradient"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.85 }}
            className="mx-auto mt-6 max-w-3xl"
          >
            <p className="font-display text-[clamp(18px,2.2vw,28px)] font-medium leading-snug text-accent-gradient">
              {hero.role}
            </p>
            <p className="mt-5 text-[clamp(14px,1.1vw,17px)] leading-relaxed text-ink-mute">
              {hero.blurb}
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 1.05 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <MagneticButton href="#work" variant="primary">
              View Projects
              <ArrowUpRight size={16} className="opacity-80" />
            </MagneticButton>
            <MagneticButton href="#contact" variant="outline">
              Contact Me
            </MagneticButton>
            <MagneticButton
              href="https://github.com/vishwasnamdeo69-commits"
              variant="ghost"
              external
            >
              <Github size={15} />
              GitHub
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
