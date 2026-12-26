"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Film,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/data/business";
import {
  MANGALORE_VIDEO_GLIMPSES,
  VIDEO_GLIMPSE_CATEGORIES,
  type VideoGlimpseCategory,
} from "@/data/video-glimpses";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function MangaloreVideoGlimpsesSection() {
  const reducedMotion = useReducedMotion();
  const filterPillId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeClipIdRef = useRef<string>("");
  const touchStartX = useRef<number | null>(null);

  const [category, setCategory] = useState<VideoGlimpseCategory>("all");
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [inView, setInView] = useState(false);
  const [nearView, setNearView] = useState(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const clips = useMemo(() => {
    if (category === "all") return MANGALORE_VIDEO_GLIMPSES;
    return MANGALORE_VIDEO_GLIMPSES.filter((item) => item.category === category);
  }, [category]);

  const safeIndex = activeIndex % clips.length;
  const activeClip = clips[safeIndex];
  activeClipIdRef.current = activeClip.id;

  const prev2Index = (safeIndex - 2 + clips.length) % clips.length;
  const prev1Index = (safeIndex - 1 + clips.length) % clips.length;
  const next1Index = (safeIndex + 1) % clips.length;
  const next2Index = (safeIndex + 2) % clips.length;

  const prev2Clip = clips.length >= 5 ? clips[prev2Index] : null;
  const prev1Clip = clips.length >= 2 ? clips[prev1Index] : null;
  const next1Clip = clips.length >= 3 ? clips[next1Index] : null;
  const next2Clip = clips.length >= 5 ? clips[next2Index] : null;

  // Observe viewport visibility so video downloads only when scrolled close and plays only while visible.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearView(true);
      setInView(true);
      return;
    }

    const nearObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearView(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: "320px 0px" }
    );

    const playObserver = new IntersectionObserver(
      (entries) => {
        setInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: "80px 0px", threshold: 0.05 }
    );

    nearObserver.observe(el);
    playObserver.observe(el);
    return () => {
      nearObserver.disconnect();
      playObserver.disconnect();
    };
  }, []);

  // Allow autoplay whenever the reel is in view and not manually paused.
  // (Many mobile devices enable reduced-motion / battery-saver defaults, which should not freeze reels.)
  const shouldAutoPlay = inView && !userPaused;

  const applyMobileVideoAttrs = useCallback((el: HTMLVideoElement, mutedVal: boolean) => {
    el.defaultMuted = mutedVal;
    el.muted = mutedVal;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "true");
    el.setAttribute("x5-playsinline", "true");
    if (mutedVal) {
      el.setAttribute("muted", "");
    } else {
      el.removeAttribute("muted");
    }
  }, []);

  const playElementWithFallback = useCallback(
    (el: HTMLVideoElement | null, allowMutedFallback = true) => {
      if (!el) return;
      applyMobileVideoAttrs(el, isMuted);
      if (el.readyState === 0) {
        try {
          el.load();
        } catch {
          // Ignore load error and attempt play
        }
      }
      const promise = el.play();
      if (promise && typeof promise.then === "function") {
        promise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Browser blocked unmuted autoplay: retry muted so mobile & desktop reels never stall.
            if (allowMutedFallback && !el.muted) {
              applyMobileVideoAttrs(el, true);
              setIsMuted(true);
              el.play()
                .then(() => setIsPlaying(true))
                .catch(() => setIsPlaying(false));
            } else {
              setIsPlaying(false);
            }
          });
      }
    },
    [applyMobileVideoAttrs, isMuted]
  );

  const tryPlayVideo = useCallback(
    (el: HTMLVideoElement | null) => {
      if (!el || !shouldAutoPlay) return;
      playElementWithFallback(el, true);
    },
    [shouldAutoPlay, playElementWithFallback]
  );

  // Sync video playback with active clip, viewport visibility, pause state, and reduced motion.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;

    if (!shouldAutoPlay) {
      video.pause();
      setIsPlaying(false);
      return;
    }

    tryPlayVideo(video);
  }, [activeClip.id, shouldAutoPlay, isMuted, tryPlayVideo]);

  const goToIndex = useCallback(
    (next: number, dir?: 1 | -1) => {
      const normalized = (next + clips.length) % clips.length;
      setNearView(true);
      setUserPaused(false);
      setSlideDir(dir ?? (normalized >= safeIndex ? 1 : -1));
      setActiveIndex(normalized);
      setCurrentTime(0);
      setDuration(0);
    },
    [clips.length, safeIndex]
  );

  function handleCategoryChange(nextCategory: VideoGlimpseCategory) {
    setNearView(true);
    setUserPaused(false);
    setCategory(nextCategory);
    setActiveIndex(0);
    setSlideDir(1);
    setCurrentTime(0);
    setDuration(0);
  }

  function handleTogglePlay() {
    if (!nearView) setNearView(true);
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      setUserPaused(false);
      playElementWithFallback(video, true);
    } else {
      setUserPaused(true);
      video.pause();
      setIsPlaying(false);
    }
  }

  function handleToggleMute() {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      applyMobileVideoAttrs(videoRef.current, nextMuted);
    }
  }

  function handleRestart() {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    setCurrentTime(0);
    setUserPaused(false);
    const promise = video.play();
    if (promise && typeof promise.then === "function") {
      promise.then(() => setIsPlaying(true)).catch(() => {});
    }
  }

  function handleSeek(event: React.ChangeEvent<HTMLInputElement>) {
    const video = videoRef.current;
    const value = Number(event.target.value);
    setCurrentTime(value);
    if (video && Number.isFinite(value)) {
      video.currentTime = value;
    }
  }

  function handleVideoEnded() {
    if (userPaused) {
      setIsPlaying(false);
      return;
    }
    if (clips.length > 1) {
      goToIndex(safeIndex + 1, 1);
    } else if (videoRef.current) {
      videoRef.current.currentTime = 0;
      setCurrentTime(0);
      playElementWithFallback(videoRef.current, true);
    }
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= 40) {
      goToIndex(safeIndex + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }
  }

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      ref={sectionRef}
      id="mangalore-glimpses"
      aria-labelledby="video-glimpses-heading"
      className="relative scroll-mt-20 overflow-hidden bg-navy-950 py-14 text-white sm:py-20"
    >
      {/* Centered deep royal-navy ambient stage glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_54%,rgba(2,44,130,0.48),transparent_72%)]"
      />

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        {/* Centered Header + Category Filter Pills */}
        <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-white/80 sm:text-sm">
            <Film
              strokeWidth={2}
              className="h-3.5 w-3.5 text-brand-red"
              aria-hidden="true"
            />
            <span>Mangalore reels &amp; short glimpses</span>
          </p>
          <h2
            id="video-glimpses-heading"
            className="mt-2 font-heading text-[30px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[40px]"
          >
            Culture, temples and coastal landmarks in motion
          </h2>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter Mangalore video glimpses"
            className="no-scrollbar mt-5 flex max-w-full gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:justify-center sm:overflow-visible"
          >
            {VIDEO_GLIMPSE_CATEGORIES.map((tab) => {
              const selected = category === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleCategoryChange(tab.value)}
                  className={`relative inline-flex min-h-[40px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full px-4 text-xs font-semibold transition-colors sm:text-[13px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    selected
                      ? "text-white"
                      : "border border-white/14 bg-white/[0.05] text-white/80 hover:border-white/28 hover:text-white"
                  }`}
                >
                  {selected ? (
                    <m.span
                      layoutId={
                        reducedMotion ? undefined : `filter-${filterPillId}`
                      }
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-red-cta shadow-[0_6px_18px_rgba(214,13,18,0.34)]"
                    />
                  ) : null}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Full-Width Centered Cinema Reel Slider */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative mx-auto mt-8 flex max-w-[1200px] items-center justify-center py-2 sm:mt-10"
        >
          {/* Far Left Peeking Reel (xl+) */}
          {prev2Clip ? (
            <m.button
              type="button"
              onClick={() => goToIndex(prev2Index, -1)}
              aria-label={`Jump to glimpse: ${prev2Clip.title}`}
              whileHover={reducedMotion ? undefined : { scale: 0.78 }}
              whileTap={reducedMotion ? undefined : { scale: 0.73 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative z-0 -mr-14 hidden aspect-[9/15.2] w-[205px] shrink-0 scale-[0.74] cursor-pointer overflow-hidden rounded-[22px] border border-white/12 bg-[#021242] opacity-35 shadow-xl transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-white xl:block"
            >
              <img
                src={prev2Clip.poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/40 to-navy-950/30"
              />
              <div className="absolute inset-x-3 bottom-3 text-left">
                <span className="line-clamp-1 font-heading text-xs font-bold text-white">
                  {prev2Clip.title}
                </span>
              </div>
            </m.button>
          ) : null}

          {/* Left Peeking Neighbor Reel (md+) */}
          {prev1Clip ? (
            <m.button
              type="button"
              onClick={() => goToIndex(prev1Index, -1)}
              aria-label={`Play previous glimpse: ${prev1Clip.title}`}
              whileHover={reducedMotion ? undefined : { scale: 0.9 }}
              whileTap={reducedMotion ? undefined : { scale: 0.85 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative z-10 -mr-6 hidden aspect-[9/15.2] w-[220px] shrink-0 scale-[0.86] lg:-mr-7 cursor-pointer overflow-hidden rounded-[24px] border border-white/18 bg-[#021242] opacity-60 shadow-2xl transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-white md:block lg:w-[235px]"
            >
              <img
                src={prev1Clip.poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-navy-950/25"
              />
              <div className="absolute inset-x-3.5 bottom-3.5 text-left">
                <span className="block text-[10px] font-medium text-white/75">
                  Previous
                </span>
                <span className="mt-0.5 line-clamp-1 font-heading text-xs font-bold text-white">
                  {prev1Clip.title}
                </span>
              </div>
            </m.button>
          ) : null}

          {/* Active Centered 9:16 Reel Stage + Built-in Video Controller */}
          <div className="relative z-20 mx-auto w-full max-w-[320px] shrink-0 sm:w-[320px] md:mx-0 lg:w-[344px]">
            <div className="relative aspect-[9/15.4] w-full overflow-hidden rounded-[28px] border border-white/25 bg-[#000824] shadow-[0_30px_80px_rgba(0,0,0,0.65)] ring-1 ring-white/10">
              <AnimatePresence mode="popLayout" initial={false}>
                <m.div
                  key={activeClip.id}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: slideDir > 0 ? 28 : -28,
                          scale: 0.97,
                        }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          x: slideDir > 0 ? -24 : 24,
                          scale: 0.97,
                        }
                  }
                  transition={{
                    duration: reducedMotion ? 0.15 : 0.34,
                    ease: EASE,
                  }}
                  className="absolute inset-0"
                >
                  <video
                    key={activeClip.id}
                    ref={(el) => {
                      if (el) {
                        if (activeClipIdRef.current === activeClip.id) {
                          videoRef.current = el;
                          applyMobileVideoAttrs(el, isMuted);
                        }
                      } else if (videoRef.current?.dataset.clipId === activeClip.id) {
                        videoRef.current = null;
                      }
                    }}
                    data-clip-id={activeClip.id}
                    src={activeClip.src}
                    poster={activeClip.poster}
                    autoPlay={shouldAutoPlay}
                    muted={isMuted}
                    playsInline
                    preload={shouldAutoPlay ? "auto" : nearView ? "metadata" : "none"}
                    onError={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      setIsPlaying(false);
                    }}
                    onClick={handleTogglePlay}
                    onLoadedMetadata={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      setDuration(e.currentTarget.duration || 0);
                      tryPlayVideo(e.currentTarget);
                    }}
                    onCanPlay={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      tryPlayVideo(e.currentTarget);
                    }}
                    onTimeUpdate={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      setCurrentTime(e.currentTarget.currentTime || 0);
                    }}
                    onPlay={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      setIsPlaying(true);
                    }}
                    onPause={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      setIsPlaying(false);
                    }}
                    onEnded={(e) => {
                      if (e.currentTarget.dataset.clipId !== activeClipIdRef.current) return;
                      handleVideoEnded();
                    }}
                    aria-label={`${activeClip.title} video glimpse`}
                    className="h-full w-full cursor-pointer touch-pan-y object-cover"
                  />
                </m.div>
              </AnimatePresence>

              {/* Top & Bottom Contrast Scrims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-navy-950/82 via-navy-950/28 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-navy-950/95 via-navy-950/60 to-transparent"
              />

              {/* Top Overlay: Category Badge + Counter + Mute/Unmute */}
              <div className="absolute inset-x-3.5 top-3.5 z-20 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/22 bg-navy-950/75 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-brand-red"
                  />
                  <span>{activeClip.categoryLabel}</span>
                </span>

                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border border-white/18 bg-navy-950/72 px-2.5 py-1 text-[11px] font-semibold tabular-nums text-white/90 backdrop-blur-md">
                    {safeIndex + 1} / {clips.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleToggleMute}
                    aria-pressed={!isMuted}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="inline-flex h-8 w-8 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/22 bg-navy-950/78 text-white backdrop-blur-md transition-colors hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-white"
                  >
                    {isMuted ? (
                      <VolumeX strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Volume2 strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              {/* Center Tap-to-Play Indicator when Paused (always visible at opacity 1) */}
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={`Play ${activeClip.title}`}
                  className="absolute left-1/2 top-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/35 bg-navy-950/75 text-white shadow-[0_12px_30px_rgba(0,0,0,0.45)] backdrop-blur-md transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <Play
                    strokeWidth={2}
                    className="pointer-events-none h-6 w-6 translate-x-[1.5px] fill-white"
                    aria-hidden="true"
                  />
                </button>
              ) : null}

              {/* Bottom Built-in Video Controller Deck */}
              <div className="absolute inset-x-3 bottom-3 z-20 rounded-2xl border border-white/16 bg-navy-950/80 p-3 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate font-heading text-sm font-bold text-white">
                      {activeClip.title}
                    </p>
                    <p className="flex items-center gap-1 truncate font-[family-name:var(--font-ibm-plex-sans)] text-[11px] text-white/75">
                      <MapPin
                        strokeWidth={2}
                        className="h-3 w-3 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span className="truncate">{activeClip.location}</span>
                    </p>
                  </div>

                  <span className="shrink-0 font-[family-name:var(--font-ibm-plex-sans)] text-[11px] font-medium tabular-nums text-white/75">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                {/* Interactive Seek Scrubber */}
                <div className="relative mt-2.5 flex h-4 items-center">
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full overflow-hidden rounded-full bg-white/20"
                  >
                    <div
                      className="h-full rounded-full bg-brand-red transition-[width] duration-100"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={duration || 1}
                    step={0.1}
                    value={currentTime}
                    onChange={handleSeek}
                    aria-label="Seek video position"
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </div>

                {/* Controller Action Row */}
                <div className="mt-2 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? "Pause video" : "Play video"}
                      className="inline-flex h-9 w-9 cursor-pointer touch-manipulation items-center justify-center rounded-full bg-red-cta text-white shadow-xs transition-colors hover:bg-brand-red active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      {isPlaying ? (
                        <Pause strokeWidth={2.2} className="h-4 w-4" aria-hidden="true" />
                      ) : (
                        <Play
                          strokeWidth={2.2}
                          className="h-4 w-4 translate-x-[1px] fill-white"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleRestart}
                      aria-label="Replay clip from start"
                      title="Replay"
                      className="inline-flex h-9 w-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/18 bg-white/[0.08] text-white/90 transition-colors hover:bg-white/18 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <RotateCcw strokeWidth={2} className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => goToIndex(safeIndex - 1, -1)}
                      aria-label="Previous video glimpse"
                      className="inline-flex h-9 w-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/18 bg-white/[0.08] text-white transition-colors hover:bg-white/18 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <ChevronLeft strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goToIndex(safeIndex + 1, 1)}
                      aria-label="Next video glimpse"
                      className="inline-flex h-9 w-9 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/18 bg-white/[0.08] text-white transition-colors hover:bg-white/18 active:scale-95 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <ChevronRight strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Peeking Neighbor Reel (md+) */}
          {next1Clip ? (
            <m.button
              type="button"
              onClick={() => goToIndex(next1Index, 1)}
              aria-label={`Play next glimpse: ${next1Clip.title}`}
              whileHover={reducedMotion ? undefined : { scale: 0.9 }}
              whileTap={reducedMotion ? undefined : { scale: 0.85 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative z-10 -ml-6 hidden aspect-[9/15.2] w-[220px] shrink-0 scale-[0.86] lg:-ml-7 cursor-pointer overflow-hidden rounded-[24px] border border-white/18 bg-[#021242] opacity-60 shadow-2xl transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-white md:block lg:w-[235px]"
            >
              <img
                src={next1Clip.poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-navy-950/25"
              />
              <div className="absolute inset-x-3.5 bottom-3.5 text-left">
                <span className="block text-[10px] font-medium text-white/75">
                  Up next
                </span>
                <span className="mt-0.5 line-clamp-1 font-heading text-xs font-bold text-white">
                  {next1Clip.title}
                </span>
              </div>
            </m.button>
          ) : null}

          {/* Far Right Peeking Reel (xl+) */}
          {next2Clip ? (
            <m.button
              type="button"
              onClick={() => goToIndex(next2Index, 1)}
              aria-label={`Jump to glimpse: ${next2Clip.title}`}
              whileHover={reducedMotion ? undefined : { scale: 0.78 }}
              whileTap={reducedMotion ? undefined : { scale: 0.73 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="group relative z-0 -ml-14 hidden aspect-[9/15.2] w-[205px] shrink-0 scale-[0.74] cursor-pointer overflow-hidden rounded-[22px] border border-white/12 bg-[#021242] opacity-35 shadow-xl transition-opacity duration-200 hover:opacity-70 focus-visible:outline-2 focus-visible:outline-white xl:block"
            >
              <img
                src={next2Clip.poster}
                alt=""
                loading="lazy"
                decoding="async"
                aria-hidden="true"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-navy-950/92 via-navy-950/40 to-navy-950/30"
              />
              <div className="absolute inset-x-3 bottom-3 text-left">
                <span className="line-clamp-1 font-heading text-xs font-bold text-white">
                  {next2Clip.title}
                </span>
              </div>
            </m.button>
          ) : null}
        </div>

        {/* Centered Expanding Pill Pagination + Compact WhatsApp CTA */}
        <div className="mt-5 flex flex-col items-center gap-4">
          <div className="flex items-center justify-center gap-1.5">
            {clips.map((clip, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={clip.id}
                  type="button"
                  onClick={() => goToIndex(idx)}
                  aria-label={`Jump to ${clip.title}`}
                  aria-pressed={isSelected}
                  className="inline-flex h-6 cursor-pointer items-center px-0.5 focus-visible:outline-2 focus-visible:outline-white"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ease-out ${
                      isSelected
                        ? "w-7 bg-brand-red"
                        : "w-1.5 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <a
            href={buildWhatsAppUrl(activeClip.whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent("whatsapp_click", {
                location: "video_glimpses_section",
                label: activeClip.title,
              })
            }
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-whatsapp px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(15,122,66,0.3)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
            <span>Plan this trip on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
