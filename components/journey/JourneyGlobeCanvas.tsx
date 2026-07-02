"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import { GlobeEngine } from "./globe-engine";

type Props = {
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
};

export type JourneyGlobeCanvasHandle = {
  setFocusId: (id: string | null) => void;
};

let sharedEngine: GlobeEngine | null = null;
let engineUsers = 0;
let disposeTimer: ReturnType<typeof setTimeout> | null = null;

const JourneyGlobeCanvas = forwardRef<JourneyGlobeCanvasHandle, Props>(function JourneyGlobeCanvas(
  { onHover, onSelect },
  ref
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<GlobeEngine | null>(null);
  const callbacksRef = useRef({ onHover, onSelect });

  callbacksRef.current = { onHover, onSelect };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (disposeTimer) {
      clearTimeout(disposeTimer);
      disposeTimer = null;
    }

    const callbacks = {
      onHover: (id: string | null) => callbacksRef.current.onHover(id),
      onSelect: (id: string) => callbacksRef.current.onSelect(id),
    };

    if (!sharedEngine) {
      sharedEngine = new GlobeEngine(el, callbacks);
    } else {
      sharedEngine.setCallbacks(callbacks);
      sharedEngine.attachTo(el);
    }

    engineUsers += 1;
    engineRef.current = sharedEngine;
    sharedEngine.start();

    return () => {
      engineUsers = Math.max(0, engineUsers - 1);
      engineRef.current = null;
      if (engineUsers === 0 && sharedEngine) {
        sharedEngine.stop();
        disposeTimer = setTimeout(() => {
          if (engineUsers === 0 && sharedEngine) {
            sharedEngine.dispose();
            sharedEngine = null;
          }
        }, 1500);
      }
    };
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      setFocusId: (id: string | null) => {
        engineRef.current?.setFocusId(id);
      },
    }),
    []
  );

  return <div ref={containerRef} className="journey-globe-canvas absolute inset-0" />;
});

export default JourneyGlobeCanvas;
