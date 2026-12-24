"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MoveHorizontal } from "lucide-react";
import { copy } from "@/lib/translations";
import type { BeforeAfterPair, Lang } from "@/lib/types";

interface CraftShowcaseProps {
  lang: Lang;
  beforeImageUrl?: string;
  afterImageUrl?: string;
  transformations?: BeforeAfterPair[];
}

export function CraftShowcase({
  lang,
  beforeImageUrl,
  afterImageUrl,
  transformations,
}: CraftShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const gestureRef = useRef<{
    mode: "idle" | "pending" | "horizontal" | "vertical";
    startX: number;
    startY: number;
  }>({ mode: "idle", startX: 0, startY: 0 });

  const pairs = useMemo<BeforeAfterPair[]>(() => {
    if (transformations && transformations.length > 0) {
      return transformations;
    }
    if (beforeImageUrl || afterImageUrl) {
      return [
        {
          id: "default",
          labelEn: "Signature Transformation",
          labelPa: "ਖਾਸ ਤਬਦੀਲੀ",
          beforeImageUrl: beforeImageUrl || "",
          afterImageUrl: afterImageUrl || "",
        },
      ];
    }
    return [];
  }, [transformations, beforeImageUrl, afterImageUrl]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [split, setSplit] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [beforeFailed, setBeforeFailed] = useState(false);
  const [afterFailed, setAfterFailed] = useState(false);
  const t = copy[lang].craft;

  const activePair = pairs[activeIndex] ?? pairs[0];
  const currentBeforeUrl = activePair?.beforeImageUrl || beforeImageUrl;
  const currentAfterUrl = activePair?.afterImageUrl || afterImageUrl;

  useEffect(() => {
    setBeforeFailed(false);
  }, [currentBeforeUrl]);

  useEffect(() => {
    setAfterFailed(false);
  }, [currentAfterUrl]);

  const showBeforeImg = Boolean(currentBeforeUrl && !beforeFailed);
  const showAfterImg = Boolean(currentAfterUrl && !afterFailed);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 92%", "start 45%"],
  });

  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["circle(38% at 50% 50%)", "circle(125% at 50% 50%)"]
  );

  const updateFromClientX = (clientX: number) => {
    const rect = sliderRef.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplit(Math.max(4, Math.min(96, pct)));
  };

  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") {
      gestureRef.current = {
        mode: "pending",
        startX: e.clientX,
        startY: e.clientY,
      };
      return;
    }

    gestureRef.current = {
      mode: "horizontal",
      startX: e.clientX,
      startY: e.clientY,
    };
    setIsDragging(true);
    updateFromClientX(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (gesture.mode === "idle" || gesture.mode === "vertical") return;

    if (gesture.mode === "pending") {
      const dx = Math.abs(e.clientX - gesture.startX);
      const dy = Math.abs(e.clientY - gesture.startY);
      if (dx < 5 && dy < 5) return;

      if (dx >= dy * 0.85) {
        gesture.mode = "horizontal";
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Pointer capture may not be supported in some synthetic events
        }
        updateFromClientX(e.clientX);
      } else {
        gesture.mode = "vertical";
      }
      return;
    }

    if (gesture.mode === "horizontal") {
      updateFromClientX(e.clientX);
    }
  };

  const handleStopDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (gestureRef.current.mode === "pending") {
      updateFromClientX(e.clientX);
    }
    gestureRef.current.mode = "idle";
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKnobPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    gestureRef.current = {
      mode: "horizontal",
      startX: e.clientX,
      startY: e.clientY,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSplit((s) => Math.max(4, s - 5));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSplit((s) => Math.min(96, s + 5));
    } else if (e.key === "Home") {
      e.preventDefault();
      setSplit(4);
    } else if (e.key === "End") {
      e.preventDefault();
      setSplit(96);
    }
  };

  const selectPair = (index: number) => {
    setActiveIndex(index);
    setSplit(50);
  };

  return (
    <section
      id="craft"
      ref={containerRef}
      className="mx-auto max-w-5xl px-5 py-16 text-center sm:px-6 sm:py-24"
    >
      <p className="text-[10px] font-semibold tracking-[0.3em] text-[#DFB775] sm:text-[11px] sm:tracking-[0.34em]">
        {t.eyebrow}
      </p>
      <h2 className="font-display mt-2 text-2xl font-bold tracking-wide gold-gradient-text sm:text-5xl">
        {t.title}
      </h2>
      <p className="mt-2 text-xs text-white/65 sm:text-sm">{t.hint}</p>

      {pairs.length > 1 && (
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Transformation looks"
        >
          {pairs.map((pair, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={pair.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => selectPair(idx)}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] uppercase transition ${
                  active
                    ? "border-[#F6DCA7] bg-[#DFB775] text-[#0B0B0C] shadow-[0_0_20px_rgba(223,183,117,0.35)]"
                    : "border-white/15 bg-white/[0.04] text-white/75 hover:border-[#DFB775]/60 hover:text-white"
                }`}
              >
                {lang === "pa" ? pair.labelPa : pair.labelEn}
              </button>
            );
          })}
        </div>
      )}

      <motion.div
        style={{ clipPath }}
        ref={sliderRef}
        onPointerDown={handleCardPointerDown}
        onPointerMove={handleCardPointerMove}
        onPointerUp={handleStopDrag}
        onPointerCancel={handleStopDrag}
        className={`relative mx-auto mt-7 aspect-[4/4] max-h-[460px] w-full max-w-2xl cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-3xl border transition-colors sm:mt-9 ${
          isDragging ? "border-[#F6DCA7]" : "border-[#DFB775]/45"
        } shadow-[0_24px_60px_-18px_rgba(0,0,0,0.85)]`}
      >
        {/* AFTER Layer */}
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_55%_45%,#6e4d1b_0%,#2b1f0f_48%,#0a090b_100%)]">
          {showAfterImg ? (
            <img
              key={currentAfterUrl}
              src={currentAfterUrl}
              alt={t.after}
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setAfterFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : (
            <>
              <div className="h-36 w-36 rounded-full bg-[radial-gradient(circle,#faecc8_0%,#DFB775_32%,transparent_72%)] opacity-90 blur-sm sm:h-48 sm:w-48" />
              <span className="font-display mt-4 text-base tracking-[0.2em] text-[#F3D59B] sm:text-xl">
                LUMINOUS FINISH
              </span>
            </>
          )}
          <div
            className="pointer-events-none absolute inset-3 rounded-[1.15rem] border border-[#F6DCA7]/22"
            aria-hidden="true"
          />
          <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-[#DFB775]/70 bg-[#0B0B0C]/85 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-[#F6DCA7] backdrop-blur-sm sm:right-5 sm:top-5">
            {t.after}
          </span>
        </div>

        {/* BEFORE Layer */}
        <div
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-[#2a2a2e] via-[#171719] to-[#0a0a0b]"
        >
          {showBeforeImg ? (
            <img
              key={currentBeforeUrl}
              src={currentBeforeUrl}
              alt={t.before}
              draggable={false}
              referrerPolicy="no-referrer"
              onError={() => setBeforeFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
            />
          ) : (
            <>
              <div className="h-32 w-32 rounded-full bg-[radial-gradient(circle,#8e8e93_0%,#3a3a3c_42%,transparent_72%)] opacity-65 blur-md sm:h-44 sm:w-44" />
              <span className="font-display mt-4 text-base tracking-[0.2em] text-white/55 sm:text-xl">
                RAW BASE
              </span>
            </>
          )}
          <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/30 bg-[#0B0B0C]/85 px-3 py-1 text-[10px] font-bold tracking-[0.18em] text-white/85 backdrop-blur-sm sm:left-5 sm:top-5">
            {t.before}
          </span>
        </div>

        {/* Interactive Divider Handle */}
        <div
          role="slider"
          tabIndex={0}
          aria-label="Before and after comparison handle"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(split)}
          onKeyDown={handleKeyDown}
          onPointerDown={handleKnobPointerDown}
          onPointerMove={handleCardPointerMove}
          onPointerUp={handleStopDrag}
          onPointerCancel={handleStopDrag}
          style={{ left: `${split}%` }}
          className="absolute inset-y-0 z-20 flex w-14 -translate-x-1/2 touch-none items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-[#F3D59B]"
        >
          <div className="pointer-events-none h-full w-[2.5px] bg-gradient-to-b from-[#F6DCA7] via-[#DFB775] to-[#F6DCA7] shadow-[0_0_16px_rgba(223,183,117,0.9)]" />
          <div
            className={`pointer-events-none absolute flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#DFB775] text-[#0B0B0C] shadow-[0_0_26px_rgba(223,183,117,0.75)] transition-transform duration-150 ${
              isDragging ? "scale-110 bg-[#F6DCA7]" : "scale-100"
            }`}
          >
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </div>
        </div>
      </motion.div>

      <div className="mt-4 flex items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setSplit(92)}
          className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-white/75 transition hover:border-[#DFB775]/60 hover:text-[#F6DCA7]"
        >
          {t.before}
        </button>
        <button
          type="button"
          onClick={() => setSplit(50)}
          className="cursor-pointer rounded-full border border-[#DFB775]/40 bg-[#DFB775]/10 px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F6DCA7] transition hover:bg-[#DFB775]/20"
        >
          50 / 50
        </button>
        <button
          type="button"
          onClick={() => setSplit(8)}
          className="cursor-pointer rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-white/75 transition hover:border-[#DFB775]/60 hover:text-[#F6DCA7]"
        >
          {t.after}
        </button>
      </div>
    </section>
  );
}
