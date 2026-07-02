"use client";

import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/data";

export default function Projects() {
  return (
    <section id="work" className="relative overflow-hidden py-[clamp(75px,10vw,135px)]">
      <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Reveal>
              <Eyebrow number="02" className="mb-6">
                Selected work
              </Eyebrow>
            </Reveal>
            <WordsReveal
              as="h2"
              text="Products built at the edge of AI and craft."
              className="font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.06] tracking-tight text-gradient max-w-[820px]"
              stagger={0.05}
            />
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-[14px] leading-relaxed text-ink-mute">
              Five recent systems spanning retrieval, civic-tech, semantic matching
              and product-level AI. Each one shipped, iterated, and instrumented.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col gap-9">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} reverse={i % 2 === 1} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
