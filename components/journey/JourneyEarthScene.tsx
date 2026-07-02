"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import JourneyGlobeCanvas, { type JourneyGlobeCanvasHandle } from "./JourneyGlobeCanvas";
import { journeyNodes } from "@/lib/journey-nodes";
import { cn } from "@/lib/utils";

type Props = {
  activeId: string;
  onActiveChange: (id: string) => void;
};

function JourneyEarthSceneBase({ activeId, onActiveChange }: Props) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const globeRef = useRef<JourneyGlobeCanvasHandle>(null);

  const focusId = useMemo(() => hoveredId ?? activeId, [hoveredId, activeId]);

  useEffect(() => {
    globeRef.current?.setFocusId(focusId);
  }, [focusId]);

  return (
    <div className="journey-globe-column relative">
      <div className="innovation-map-border innovation-map-border--globe" aria-hidden />
      <div className="innovation-map-vignette innovation-map-vignette--globe" aria-hidden />

      <div className="innovation-map-viewport innovation-map-viewport--globe relative min-h-[300px] flex-1 md:min-h-[380px]">
        <JourneyGlobeCanvas
          ref={globeRef}
          onHover={setHoveredId}
          onSelect={onActiveChange}
        />
      </div>

      <div className="journey-pills-bar flex flex-wrap gap-2 border-t border-white/10 bg-black/20 p-3 backdrop-blur-md md:p-4">
        {journeyNodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => onActiveChange(node.id)}
            onMouseEnter={() => setHoveredId(node.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={cn(
              "innovation-pill innovation-pill--dark",
              focusId === node.id && "innovation-pill--active",
              node.highlight && "innovation-pill--win"
            )}
          >
            {node.label}
          </button>
        ))}
      </div>
    </div>
  );
}

const JourneyEarthScene = memo(JourneyEarthSceneBase);

export default JourneyEarthScene;
