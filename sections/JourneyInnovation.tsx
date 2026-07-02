"use client";

import { useCallback, useMemo, useState } from "react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import JourneyDetailPanel from "@/components/journey/JourneyDetailPanel";
import JourneyEarthScene from "@/components/journey/JourneyEarthScene";
import { getJourneyNode, journeyNodes } from "@/lib/journey-nodes";

export default function JourneyInnovation() {
  const [activeId, setActiveId] = useState("tit-shrijan");

  const handleSelect = useCallback((id: string) => {
    setActiveId(id);
  }, []);

  const active = useMemo(() => getJourneyNode(activeId), [activeId]);
  const activeIndex = useMemo(() => {
    const idx = journeyNodes.findIndex((n) => n.id === activeId);
    return idx >= 0 ? idx : 0;
  }, [activeId]);
  const prev = journeyNodes[(activeIndex - 1 + journeyNodes.length) % journeyNodes.length];
  const next = journeyNodes[(activeIndex + 1) % journeyNodes.length];

  return (
    <section
      id="journey"
      className="journey-innovation relative overflow-hidden py-[clamp(72px,10vw,140px)]"
    >
      <div className="journey-innovation-grid" aria-hidden />

      <div className="relative mx-auto w-full max-w-[1440px] px-6 lg:px-10">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <Eyebrow number="06" className="mx-auto mb-6 justify-center">
              Innovation journey
            </Eyebrow>
          </Reveal>
          <WordsReveal
            as="h2"
            text="Journey Through Innovation"
            className="font-display text-[clamp(28px,3.6vw,52px)] font-medium leading-[1.06] tracking-tight text-gradient"
            stagger={0.05}
          />
          <Reveal delay={0.2} y={16}>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ink-mute">
              A cinematic Earth-interface mapping hackathons, campuses, and milestones
              across India — an engineering innovation journey in motion.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.2} y={36} className="mt-10">
          <div className="innovation-map-shell innovation-map-shell--globe relative overflow-hidden">
            <div className="journey-split">
              {/* LEFT — Earth visualization */}
              <JourneyEarthScene activeId={activeId} onActiveChange={handleSelect} />

              {/* RIGHT — Details panel */}
              <div className="journey-detail-column">
                {active && (
                  <JourneyDetailPanel
                    node={active}
                    onPrev={() => setActiveId(prev.id)}
                    onNext={() => setActiveId(next.id)}
                    prevLabel={prev.label}
                    nextLabel={next.label}
                  />
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
