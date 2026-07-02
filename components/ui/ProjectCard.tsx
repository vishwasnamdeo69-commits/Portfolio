"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";

type ProjectMedia = Project & {
  badges?: string[];
};

function getProjectMedia(project: Project) {
  const ext = project as ProjectMedia;
  return {
    src: project.image ?? `/images/projects/${project.id}.jpeg`,
    alt: project.imageAlt ?? `${project.title} — product preview`,
    video: project.video,
    badges: ext.badges ?? derivePreviewBadges(project),
  };
}

function derivePreviewBadges(project: Project): string[] {
  const badges: string[] = [];
  if (project.href) badges.push("Live");
  const stackText = project.stack.join(" ").toLowerCase();
  if (/langchain|gemini|rag|openai|hugging|whisper|semantic|embedding|ml|ai/.test(stackText)) {
    badges.push("AI Powered");
  }
  if (/production|ship|live|national|hackathon/.test(project.highlights.join(" ").toLowerCase())) {
    badges.push("Production Ready");
  }
  return badges.slice(0, 3);
}

export default function ProjectCard({
  project,
  reverse,
  index,
}: {
  project: Project;
  reverse?: boolean;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;

    const rx = (50 - y) * 0.08;
    const ry = (x - 50) * 0.08;

    el.style.setProperty("--rx", `${rx}deg`);
    el.style.setProperty("--ry", `${ry}deg`);

    if (spotlightRef.current) {
      spotlightRef.current.style.setProperty("--sx", `${x}%`);
      spotlightRef.current.style.setProperty("--sy", `${y}%`);
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="relative"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{
          transform: "perspective(1400px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
          transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
        className={cn(
          "card-glow group relative grid grid-cols-1 overflow-hidden rounded-[28px] border border-line-border bg-white/70 backdrop-blur-md",
          "lg:grid-cols-12 lg:gap-0",
          "shadow-[0_24px_60px_-30px_rgba(15,23,42,0.18)]"
        )}
      >
      {/* Preview panel */}
      <div
        className={cn(
          "relative overflow-hidden lg:col-span-7",
          reverse && "lg:order-2"
        )}
        style={{ minHeight: 360 }}
      >
        <Preview project={project} index={index} />

        {/* Spotlight follow */}
        <div
          ref={spotlightRef}
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(420px 420px at var(--sx, 50%) var(--sy, 50%), rgba(79,124,255,0.22), transparent 70%)" }}
        />
      </div>

      {/* Info panel */}
      <div
        className={cn(
          "relative flex flex-col justify-between gap-8 p-7 lg:col-span-5 lg:p-10",
          reverse && "lg:order-1"
        )}
      >
        <div>
          <div className="flex items-center justify-between text-ink-mute">
            <span className="font-mono text-[11px] tracking-widest2">
              {project.index} · {project.year}
            </span>
            <span className="font-mono text-[11px] tracking-widest2">
              {project.role}
            </span>
          </div>

          <h3 className="mt-5 font-display text-[clamp(26px,2.8vw,40px)] font-semibold leading-[1.05] tracking-tight text-gradient">
            {project.title}
          </h3>
          <p className="mt-2 font-display text-[15px] text-accent-gradient">
            {project.tagline}
          </p>
          <p className="mt-5 text-[14px] leading-relaxed text-ink-mute">
            {project.description}
          </p>

          <ul className="mt-6 grid gap-2">
            {project.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2.5 text-[13px] text-ink-soft"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-blue" />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-6 flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <span
                key={s}
                className="rounded-full border border-line-border bg-white/80 px-2.5 py-1 text-[11px] font-medium tracking-wide text-ink-soft"
              >
                {s}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={project.href ?? "#"}
              className="group/btn inline-flex items-center gap-2 rounded-full bg-[#0c0f1c] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1a1f33]"
            >
              Live preview
              <ArrowUpRight
                size={14}
                className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </a>
            <a
              href={project.repo ?? "https://github.com/vishwasnamdeo69-commits"}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line-border bg-white/70 px-4 py-2.5 text-[13px] font-medium text-ink-soft transition-colors hover:border-ink/20 hover:text-ink"
            >
              <Github size={14} />
              Repo
            </a>
          </div>
        </div>
      </div>
      </div>
    </motion.article>
  );
}

const MEDIA_EASE = [0.22, 1, 0.36, 1] as const;
const MEDIA_FADE_MS = 420;

function Preview({ project, index }: { project: Project; index: number }) {
  const { src, alt, video, badges } = getProjectMedia(project);
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [videoMounted, setVideoMounted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canHoverVideo = useRef(false);
  const showImage = !imgError;
  const hasVideo = !!video;

  useEffect(() => {
    canHoverVideo.current =
      typeof window !== "undefined" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  }, []);

  useEffect(() => {
    setImgError(false);
    setHovered(false);
    setVideoMounted(false);
  }, [src, video]);

  const handlePreviewEnter = () => {
    if (!canHoverVideo.current || !hasVideo) return;
    setVideoMounted(true);
    setHovered(true);
  };

  const handlePreviewLeave = () => {
    if (!hasVideo) return;
    setHovered(false);
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
    }
  };

  useEffect(() => {
    if (!hovered || !hasVideo || !videoMounted) return;
    const el = videoRef.current;
    if (!el) return;

    const play = () => {
      el.play().catch(() => {});
    };

    if (el.readyState >= 2) play();
    else el.addEventListener("loadeddata", play, { once: true });

    return () => {
      el.removeEventListener("loadeddata", play);
    };
  }, [hovered, hasVideo, videoMounted]);

  const accentGlow =
    project.accent === "blue"
      ? "rgba(79,124,255,0.22)"
      : "rgba(131,111,255,0.2)";

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#eef1fa] via-[#f3f4f8] to-[#f6f6f6] p-5 sm:p-6">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background: `radial-gradient(ellipse 80% 60% at 50% 85%, ${accentGlow}, transparent 65%)`,
        }}
      />

      <div className="relative flex h-full min-h-[320px] flex-col">
        {/* Browser chrome */}
        <div className="mb-3 flex shrink-0 items-center gap-2 px-0.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#ff5f57]/75" />
            <span className="h-2 w-2 rounded-full bg-[#febc2e]/75" />
            <span className="h-2 w-2 rounded-full bg-[#28c840]/75" />
          </div>
          <div className="mx-auto h-7 min-w-0 flex-1 max-w-[200px] rounded-full border border-white/70 bg-white/45 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-md" />
          <div className="w-12 shrink-0" aria-hidden />
        </div>

        {/* Screenshot stage — ~85–90% of preview height */}
        <div className="relative min-h-0 flex-1">
          <div
            className={cn(
              "group/preview relative h-full min-h-[260px] overflow-hidden rounded-[22px]",
              "border border-white/70 bg-white/30",
              "shadow-[0_24px_48px_-28px_rgba(79,124,255,0.35),inset_0_1px_0_rgba(255,255,255,0.85)]",
              "ring-1 ring-black/[0.04]"
            )}
          >
            {/* Top edge highlight */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-4 top-0 z-20 h-px bg-gradient-to-r from-transparent via-white/90 to-transparent"
            />

            {/* Ambient glow behind image */}
            <div
              aria-hidden
              className="pointer-events-none absolute -inset-6 z-0 opacity-80 blur-2xl"
              style={{
                background: `radial-gradient(closest-side, ${accentGlow}, transparent 72%)`,
              }}
            />

            {/* Faint noise */}
            <div
              aria-hidden
              className="noise pointer-events-none absolute inset-0 z-10 opacity-[0.18] mix-blend-multiply"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={src}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.38, ease: MEDIA_EASE }}
                className="relative z-[1] h-full w-full"
                onMouseEnter={handlePreviewEnter}
                onMouseLeave={handlePreviewLeave}
              >
                <div
                  className={cn(
                    "relative h-full w-full",
                    "transition-transform duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
                    "group-hover:scale-[1.04]"
                  )}
                >
                  {showImage ? (
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className={cn(
                        "object-cover object-top",
                        "transition-opacity ease-[cubic-bezier(0.22,1,0.36,1)]",
                        hovered && hasVideo ? "opacity-0" : "opacity-100"
                      )}
                      style={{ transitionDuration: `${MEDIA_FADE_MS}ms` }}
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div
                      className={cn(
                        "flex h-full w-full items-center justify-center",
                        project.accent === "blue"
                          ? "bg-gradient-to-br from-[#dfe7ff]/80 via-[#eef1ff] to-[#f6f6f6]"
                          : "bg-gradient-to-br from-[#e7e2ff]/80 via-[#f0ecff] to-[#f6f6f6]"
                      )}
                    >
                      <span className="font-display text-[13px] font-medium tracking-wide text-ink/40">
                        {project.title}
                      </span>
                    </div>
                  )}

                  {hasVideo && videoMounted && (
                    <video
                      ref={videoRef}
                      src={video}
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      aria-hidden
                      className={cn(
                        "absolute inset-0 h-full w-full object-cover object-top",
                        "transition-opacity ease-[cubic-bezier(0.22,1,0.36,1)]",
                        hovered ? "opacity-100" : "opacity-0"
                      )}
                      style={{ transitionDuration: `${MEDIA_FADE_MS}ms` }}
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Floating glass badges */}
            <div className="pointer-events-none absolute inset-0 z-20">
              {badges.map((label, i) => {
                const positions = [
                  "left-3 top-3",
                  "right-3 top-3",
                  "left-3 bottom-3",
                ] as const;
                const isLive = label === "Live";
                return (
                  <span
                    key={label}
                    className={cn(
                      "absolute inline-flex items-center gap-1.5 rounded-full border border-white/60",
                      "bg-white/55 px-2.5 py-1 text-[10px] font-medium tracking-wide text-ink-soft",
                      "shadow-[0_8px_24px_-12px_rgba(15,23,42,0.2)] backdrop-blur-md",
                      positions[i] ?? "right-3 bottom-3"
                    )}
                  >
                    {isLive && (
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/50" />
                        <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                    )}
                    {label}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
