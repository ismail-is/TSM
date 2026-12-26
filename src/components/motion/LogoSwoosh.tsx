"use client";

import { m, useReducedMotion } from "motion/react";

interface LogoSwooshProps {
  className?: string;
  onLight?: boolean;
  compact?: boolean;
}

/**
 * Signature element: one thin double curve (red + white on dark, red + navy on light) derived from
 * the sweeping arc of the TSM Travels logo. Used in Hero and Footer only.
 */
export function LogoSwoosh({
  className = "",
  onLight = false,
  compact = false,
}: LogoSwooshProps) {
  const prefersReduced = useReducedMotion();

  if (compact) {
    return (
      <svg
        viewBox="0 0 1200 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        focusable="false"
        className={`block h-auto w-full select-none ${className}`}
        preserveAspectRatio="none"
      >
        <m.path
          d="M 4 17 C 280 4, 660 2, 1196 12"
          stroke="#F80203"
          strokeWidth="1.75"
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        />
        <m.path
          d="M 18 21 C 310 9, 690 7, 1182 17"
          stroke={onLight ? "#010B2F" : "#FFFFFF"}
          strokeWidth="1.25"
          strokeOpacity={onLight ? "0.28" : "0.78"}
          strokeLinecap="round"
          initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.36, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1200 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={`block h-auto w-full select-none ${className}`}
      preserveAspectRatio="none"
    >
      {/* Upper thin red curve */}
      <m.path
        d="M 8 32 C 260 6, 620 2, 1192 22"
        stroke="#F80203"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* Lower thin curve */}
      <m.path
        d="M 24 39 C 300 14, 670 11, 1176 30"
        stroke={onLight ? "#010B2F" : "#FFFFFF"}
        strokeWidth="2"
        strokeOpacity={onLight ? "0.28" : "0.9"}
        strokeLinecap="round"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.38, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}
