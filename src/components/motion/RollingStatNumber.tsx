"use client";

import { useEffect, useRef, useState } from "react";

const DIGITS = Array.from({ length: 20 }, (_, i) => i % 10);

interface RollingStatNumberProps {
  /** Exact stat string to display, e.g. "15+", "2K", "3K+". */
  value: string;
  /** Extra full 0–9 spins on the final digit for a playful slot-wheel feel. */
  extraSpins?: number;
  /** Base duration in ms for the first digit wheel. */
  baseDurationMs?: number;
  /** Delay between successive digit wheels in ms. */
  staggerMs?: number;
  className?: string;
}

/**
 * Pure GPU-composited odometer / slot-wheel counter.
 * Renders final digits immediately for SSR & reduced-motion safety (never opacity:0),
 * then smoothly rolls each digit wheel into place when scrolled into view.
 */
export function RollingStatNumber({
  value,
  extraSpins = 1,
  baseDurationMs = 950,
  staggerMs = 130,
  className = "",
}: RollingStatNumberProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<"idle" | "reset" | "rolling" | "done">(
    "idle"
  );
  const [popPlus, setPopPlus] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    let raf1 = 0;
    let raf2 = 0;
    let popTimer = 0;
    let doneTimer = 0;
    let triggered = false;

    const chars = value.split("");
    const digitCount = chars.filter((c) => c >= "0" && c <= "9").length;
    const totalMs = baseDurationMs + Math.max(0, digitCount - 1) * staggerMs + 220;

    const startRoll = () => {
      if (triggered) return;
      triggered = true;
      setPopPlus(false);
      setPhase("reset");

      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          setPhase("rolling");
          popTimer = window.setTimeout(() => setPopPlus(true), totalMs - 260);
          doneTimer = window.setTimeout(() => setPhase("done"), totalMs + 80);
        });
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startRoll();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
      if (popTimer) window.clearTimeout(popTimer);
      if (doneTimer) window.clearTimeout(doneTimer);
    };
  }, [value, baseDurationMs, staggerMs]);

  const chars = value.split("");
  const digitIndices = chars
    .map((ch, idx) => (ch >= "0" && ch <= "9" ? idx : -1))
    .filter((idx) => idx !== -1);
  const lastDigitIndex = digitIndices[digitIndices.length - 1] ?? -1;

  let digitOrder = 0;

  return (
    <span
      ref={rootRef}
      className={`inline-flex items-baseline tabular-nums ${className}`}
    >
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {chars.map((char, idx) => {
          const isDigit = char >= "0" && char <= "9";
          if (!isDigit) {
            return (
              <span
                key={`sym-${idx}`}
                className="inline-block leading-none transition-transform duration-300"
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1.45, 0.36, 1)",
                  transform:
                    phase === "rolling" && popPlus
                      ? "translate3d(0, -0.06em, 0) scale(1.14)"
                      : "translate3d(0, 0, 0) scale(1)",
                }}
              >
                {char}
              </span>
            );
          }

          const targetDigit = Number(char);
          const order = digitOrder++;
          const isLastDigit = idx === lastDigitIndex;
          const spins = isLastDigit ? Math.min(1, Math.max(0, extraSpins)) : 0;
          const finalIndex = targetDigit + spins * 10;

          const currentIndex =
            phase === "reset"
              ? 0
              : phase === "idle" || phase === "done"
                ? targetDigit
                : finalIndex;

          const shouldAnimate = phase === "rolling";
          const duration =
            baseDurationMs + order * staggerMs + (spins > 0 ? 180 : 0);

          return (
            <span
              key={`digit-${idx}`}
              className="relative inline-flex h-[1.06em] overflow-hidden align-baseline leading-[1.06em]"
            >
              <span
                className={`flex flex-col ${shouldAnimate ? "will-change-transform" : ""}`}
                style={{
                  transform: `translate3d(0, -${currentIndex * 1.06}em, 0)`,
                  transition: shouldAnimate
                    ? `transform ${duration}ms cubic-bezier(0.22, 1.08, 0.36, 1) ${order * 55}ms`
                    : "none",
                }}
              >
                {DIGITS.map((d, rowIdx) => (
                  <span
                    key={rowIdx}
                    className="block h-[1.06em] text-center leading-[1.06em]"
                  >
                    {d}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
