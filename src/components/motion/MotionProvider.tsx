"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";
import type { ReactNode } from "react";
import { ScrollRevealObserver } from "./ScrollRevealObserver";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <ScrollRevealObserver />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
