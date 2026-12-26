"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  HERO_JOURNEY_STOPS,
  MANGALORE_ORIGIN,
  MAP_VIEWBOX,
  type HeroJourneyStop,
} from "@/data/hero-stops";

interface MangaloreRouteMapProps {
  activeStop: HeroJourneyStop;
  onSelectStop: (stop: HeroJourneyStop) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  reducedMotion: boolean;
  cycleKey: number;
}

interface CarPose {
  x: number;
  y: number;
  angle: number;
}

const ROUTE_DURATION_MS = 950;

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function getLabelPositionClass(align: HeroJourneyStop["labelAlign"]): string {
  switch (align) {
    case "top":
      return "bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2";
    case "bottom":
      return "top-[calc(100%+8px)] left-1/2 -translate-x-1/2";
    case "left":
      return "right-[calc(100%+10px)] top-1/2 -translate-y-1/2";
    case "right":
    default:
      return "left-[calc(100%+10px)] top-1/2 -translate-y-1/2";
  }
}

export function MangaloreRouteMap({
  activeStop,
  onSelectStop,
  isPlaying,
  onTogglePlay,
  reducedMotion,
  cycleKey,
}: MangaloreRouteMapProps) {
  const activePathRef = useRef<SVGPathElement | null>(null);
  const stopButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [pathMetrics, setPathMetrics] = useState({
    length: 0,
    offset: 0,
    ready: false,
  });
  const [carPose, setCarPose] = useState<CarPose>({
    x: activeStop.x,
    y: activeStop.y,
    angle: 0,
  });

  useEffect(() => {
    const pathEl = activePathRef.current;
    if (!pathEl) return;

    const totalLength = pathEl.getTotalLength();
    if (!Number.isFinite(totalLength) || totalLength <= 0) return;

    const endPoint = pathEl.getPointAtLength(totalLength);
    const beforeEnd = pathEl.getPointAtLength(Math.max(0, totalLength - 2));
    const endAngle =
      (Math.atan2(endPoint.y - beforeEnd.y, endPoint.x - beforeEnd.x) * 180) /
      Math.PI;

    // Tier 1 reduced motion: remove car traversal along motion path, show finished route cleanly.
    if (reducedMotion) {
      setPathMetrics({ length: totalLength, offset: 0, ready: true });
      setCarPose({ x: endPoint.x, y: endPoint.y, angle: endAngle });
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / ROUTE_DURATION_MS);
      const progress = easeOutCubic(raw);
      const currentDist = progress * totalLength;

      const pt = pathEl.getPointAtLength(currentDist);
      const lookAheadDist = Math.min(totalLength, currentDist + 2.5);
      const lookBackDist = Math.max(0, currentDist - 2.5);
      const p1 = pathEl.getPointAtLength(lookBackDist);
      const p2 = pathEl.getPointAtLength(lookAheadDist);
      const angle = (Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI;

      setPathMetrics({
        length: totalLength,
        offset: totalLength * (1 - progress),
        ready: true,
      });
      setCarPose({ x: pt.x, y: pt.y, angle });

      if (raw < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeStop.id, activeStop.roadPath, reducedMotion]);

  function handleStopKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const count = HERO_JOURNEY_STOPS.length;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const targetStop = HERO_JOURNEY_STOPS[nextIndex];
      onSelectStop(targetStop);
      stopButtonRefs.current[nextIndex]?.focus();
    }
  }

  const originLeftPct = (MANGALORE_ORIGIN.x / MAP_VIEWBOX.width) * 100;
  const originTopPct = (MANGALORE_ORIGIN.y / MAP_VIEWBOX.height) * 100;

  return (
    <div
      role="region"
      aria-label="Interactive route map starting from Mangalore"
      className="relative overflow-hidden rounded-[22px] border border-white/16 bg-navy-950/64 p-4 shadow-[0_24px_56px_rgba(1,11,47,0.52)] backdrop-blur-md xl:p-5"
    >
      {/* Top map bar: active destination + accessible Pause/Play toggle */}
      <div className="mb-2 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/75">
            Your road starts in Mangalore
          </p>
          <p className="truncate font-heading text-base font-semibold text-white">
            Mangalore to {activeStop.label}
          </p>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-pressed={!isPlaying}
          aria-label={
            isPlaying ? "Pause destination tour" : "Play destination tour"
          }
          className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:border-white/40 hover:bg-white/18 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {isPlaying ? (
            <>
              <Pause strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </>
          ) : (
            <>
              <Play
                strokeWidth={2}
                className="h-3.5 w-3.5 translate-x-[0.5px]"
                aria-hidden="true"
              />
              <span>Play</span>
            </>
          )}
        </button>
      </div>

      {/* Exact aspect-locked SVG + HTML button overlay so coordinates match 1:1 */}
      <div className="relative aspect-[560/360] w-full select-none">
        <svg
          viewBox={`0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`}
          aria-hidden="true"
          className="h-full w-full overflow-visible"
        >
          <defs>
            <filter
              id="tsm-route-glow"
              x="-20%"
              y="-20%"
              width="140%"
              height="140%"
            >
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="tsm-sea-wash" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#022C82" stopOpacity="0.28" />
              <stop offset="70%" stopColor="#022C82" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#010B2F" stopOpacity="0" />
            </linearGradient>
            <clipPath id="tsm-map-clip">
              <rect x="0" y="0" width="560" height="360" rx="14" />
            </clipPath>
          </defs>

          {/* Subtle Arabian Sea western coast contour */}
          <g clipPath="url(#tsm-map-clip)">
            <path
              d="M 0 0 L 116 0 C 102 68, 92 146, 98 224 C 102 276, 118 320, 134 360 L 0 360 Z"
              fill="url(#tsm-sea-wash)"
            />
          </g>
          <path
            d="M 116 0 C 102 68, 92 146, 98 224 C 102 276, 118 320, 134 360"
            fill="none"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />

          {/* Subtle Western Ghats elevation contour arcs on the east */}
          <path
            d="M 355 24 C 392 92, 412 178, 404 342"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1"
          />
          <path
            d="M 436 16 C 474 96, 494 188, 488 348"
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
          />

          {/* Faint geographic compass watermarks */}
          <text
            x="24"
            y="188"
            fill="rgba(255,255,255,0.34)"
            fontSize="10"
            fontFamily="var(--font-ibm-plex-sans), sans-serif"
            fontWeight="500"
            letterSpacing="0.06em"
            transform="rotate(-84 24 188)"
          >
            Arabian Sea
          </text>
          <text
            x="492"
            y="84"
            fill="rgba(255,255,255,0.28)"
            fontSize="10"
            fontFamily="var(--font-ibm-plex-sans), sans-serif"
            fontWeight="500"
            textAnchor="end"
          >
            Western Ghats
          </text>

          {/* Base road network connecting Mangalore to all 5 stops */}
          {HERO_JOURNEY_STOPS.map((stop) => {
            const isSelected = stop.id === activeStop.id;
            return (
              <path
                key={stop.id}
                d={stop.roadPath}
                fill="none"
                stroke={
                  isSelected
                    ? "rgba(255,255,255,0.32)"
                    : "rgba(255,255,255,0.22)"
                }
                strokeWidth={isSelected ? "2.25" : "1.75"}
                strokeDasharray="5 6"
                strokeLinecap="round"
              />
            );
          })}

          {/* Active red road line drawn dynamically from Mangalore to selected stop */}
          <path
            ref={activePathRef}
            d={activeStop.roadPath}
            fill="none"
            stroke="#F80203"
            strokeWidth="3.5"
            strokeLinecap="round"
            filter="url(#tsm-route-glow)"
            strokeDasharray={pathMetrics.ready ? pathMetrics.length : undefined}
            strokeDashoffset={pathMetrics.ready ? pathMetrics.offset : 0}
          />

          {/* Origin beacon ring at Mangalore */}
          <circle
            cx={MANGALORE_ORIGIN.x}
            cy={MANGALORE_ORIGIN.y}
            r="12"
            fill="rgba(255,255,255,0.14)"
          />
          <circle
            cx={MANGALORE_ORIGIN.x}
            cy={MANGALORE_ORIGIN.y}
            r="6.5"
            fill="#FFFFFF"
            stroke="#010B2F"
            strokeWidth="2.5"
          />

          {/* Small stylised car moving along the active route */}
          <g
            transform={`translate(${carPose.x}, ${carPose.y}) rotate(${carPose.angle})`}
          >
            {/* Soft headlight beam ahead of car */}
            <polygon
              points="10,-3 22,-7 22,7 10,3"
              fill="rgba(255,255,255,0.22)"
            />
            {/* Car chassis */}
            <rect
              x="-11"
              y="-5.5"
              width="22"
              height="11"
              rx="4.2"
              fill="#FFFFFF"
              stroke="#010B2F"
              strokeWidth="1.5"
            />
            {/* Cabin & windshield */}
            <rect
              x="-4.5"
              y="-3.6"
              width="10.5"
              height="7.2"
              rx="2.2"
              fill="#022C82"
            />
            {/* Subtle red tail stripe echoing TSM livery */}
            <rect x="-9.5" y="-3.5" width="2.4" height="7" rx="1" fill="#F80203" />
          </g>
        </svg>

        {/* Origin label anchored cleanly beside Mangalore beacon */}
        <div
          style={{ left: `${originLeftPct}%`, top: `${originTopPct}%` }}
          className="pointer-events-none absolute -translate-x-1/2 translate-y-4"
        >
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/25 bg-navy-950/92 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm">
            <span>{MANGALORE_ORIGIN.label}</span>
          </span>
        </div>

        {/* Accessible, keyboard-friendly HTML button stops overlaid at exact SVG coordinates */}
        <div role="group" aria-label="Destinations from Mangalore">
          {HERO_JOURNEY_STOPS.map((stop, index) => {
            const isSelected = stop.id === activeStop.id;
            const leftPct = (stop.x / MAP_VIEWBOX.width) * 100;
            const topPct = (stop.y / MAP_VIEWBOX.height) * 100;

            return (
              <button
                key={stop.id}
                ref={(el) => {
                  stopButtonRefs.current[index] = el;
                }}
                type="button"
                aria-pressed={isSelected}
                aria-label={`Select route from Mangalore to ${stop.label}`}
                onClick={() => onSelectStop(stop)}
                onKeyDown={(e) => handleStopKeyDown(e, index)}
                style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2.5 focus-visible:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {/* Visible node dot */}
                <span
                  aria-hidden="true"
                  className={`relative flex h-4 w-4 items-center justify-center rounded-full border-2 transition-[transform,background-color,border-color] duration-150 ${
                    isSelected
                      ? "scale-110 border-white bg-brand-red shadow-[0_0_0_5px_rgba(248,2,3,0.3)]"
                      : "border-white/90 bg-navy-950 group-hover:scale-110 group-hover:border-white group-hover:bg-red-cta"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>

                {/* Crisp stop label pill */}
                <span
                  className={`pointer-events-none absolute whitespace-nowrap rounded-lg px-2.5 py-1 font-heading text-xs font-semibold shadow-md transition-colors duration-150 ${getLabelPositionClass(
                    stop.labelAlign
                  )} ${
                    isSelected
                      ? "border border-white/30 bg-red-cta text-white"
                      : "border border-white/18 bg-navy-950/90 text-white/92 group-hover:border-white/40 group-hover:bg-navy-800"
                  }`}
                >
                  {stop.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom status line + 6-second auto-play progress hairline */}
      <div className="mt-2 flex items-center justify-between gap-3 border-t border-white/12 pt-2.5 text-xs text-white/80">
        <span className="font-[family-name:var(--font-ibm-plex-sans)]">
          {activeStop.regionNote}
        </span>
        <span className="shrink-0 font-[family-name:var(--font-ibm-plex-sans)] text-white/70">
          Select a stop to fill drop
        </span>
      </div>

      <div
        aria-hidden="true"
        className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-white/12"
      >
        {isPlaying && !reducedMotion ? (
          <div
            key={`${activeStop.id}-${cycleKey}`}
            className="h-full origin-left bg-brand-red tsm-hero-timer"
          />
        ) : (
          <div className="h-full w-full bg-white/20" />
        )}
      </div>
    </div>
  );
}
