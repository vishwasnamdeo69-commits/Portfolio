"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, MapPin, Trophy } from "lucide-react";
import type { JourneyNode } from "@/lib/journey-nodes";
import { cn } from "@/lib/utils";

type Props = {
  node: JourneyNode;
  onPrev: () => void;
  onNext: () => void;
  prevLabel: string;
  nextLabel: string;
};

export default function JourneyDetailPanel({
  node,
  onPrev,
  onNext,
  prevLabel,
  nextLabel,
}: Props) {
  const isWin = node.highlight;
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [node.id]);

  return (
    <motion.article
      initial={{ opacity: 0, x: 12, filter: "blur(6px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, x: 8, filter: "blur(4px)" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn("journey-detail-panel", isWin && "journey-detail-panel--win")}
    >
      <div className="journey-detail-panel-image-wrap">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="journey-detail-panel-image-inner"
          >
            {!imgError ? (
              <Image
                src={node.image}
                alt={node.imageAlt}
                fill
                className="journey-detail-panel-image object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                onError={() => setImgError(true)}
              />
            ) : (
              <motion.div
                className={cn(
                  "journey-detail-panel-image-fallback",
                  `journey-detail-panel-image-fallback--${node.variant}`
                )}
                aria-hidden
              />
            )}
            <div className="journey-detail-panel-image-overlay" aria-hidden />
          </motion.div>
        </AnimatePresence>
        <div className="journey-detail-panel-image-nav" aria-label="Switch location">
          <button
            type="button"
            className="journey-detail-panel-nav-btn"
            onClick={onPrev}
            aria-label={`Previous: ${prevLabel}`}
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="journey-detail-panel-nav-btn"
            onClick={onNext}
            aria-label={`Next: ${nextLabel}`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="journey-detail-panel-image-meta">
          <span className="journey-detail-panel-image-badge">{node.eventType}</span>
        </div>
      </div>

      <div className="journey-detail-panel-body">
        <div className="journey-detail-panel-header">
          <div
            className={cn(
              "journey-detail-panel-icon",
              isWin && "journey-detail-panel-icon--win"
            )}
          >
            {isWin ? (
              <Trophy size={18} className="text-accent-violet" strokeWidth={1.75} />
            ) : (
              <MapPin size={18} className="text-accent-blue" strokeWidth={1.75} />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="journey-detail-panel-meta">
              {node.category} · {node.year}
            </p>
            <h3 className="journey-detail-panel-title">{node.label}</h3>
            <p className="journey-detail-panel-place">{node.place}</p>
          </div>
        </div>

        {node.achievement && (
          <p className="journey-detail-panel-achievement">{node.achievement}</p>
        )}

        <p className="journey-detail-panel-context">{node.context}</p>

        <motion.div
          className="journey-detail-panel-tags"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.08 }}
        >
          {node.tags.map((tag) => (
            <span key={tag} className="journey-detail-panel-tag">
              {tag}
            </span>
          ))}
        </motion.div>

        <ul className="journey-detail-panel-highlights">
          {node.highlights.map((line, i) => (
            <motion.li
              key={line}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              className="journey-detail-panel-highlight"
            >
              <span className="journey-detail-panel-bullet" aria-hidden />
              <span>{line}</span>
            </motion.li>
          ))}
        </ul>

        <div className="journey-detail-panel-stats">
          {node.stats.map((stat) => (
            <div key={stat.label} className="journey-detail-panel-stat">
              <span className="journey-detail-panel-stat-label">{stat.label}</span>
              <span className="journey-detail-panel-stat-value">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}
