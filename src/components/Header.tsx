"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { m, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Bus,
  BusFront,
  CarFront,
  ChevronDown,
  Compass,
  Heart,
  MapPin,
  Menu,
  Navigation,
  Phone,
  Plane,
  X,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { trackEvent } from "@/lib/analytics";
import { TopDispatchBar } from "@/components/TopDispatchBar";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";

const EASE = [0.16, 1, 0.3, 1] as const;

const FLEET_MENU_ITEMS = [
  {
    label: "Innova & Innova Crysta",
    meta: "6 or 7 seats, highway and family trips",
    href: "/innova-cab-mangalore",
    icon: CarFront,
  },
  {
    label: "Tempo Traveller",
    meta: "12 seats, group and temple tours",
    href: "/tempo-traveller-mangalore",
    icon: Bus,
  },
  {
    label: "Mini Bus & Full Buses",
    meta: "22, 25, 33 and 49 seats for events",
    href: "/mini-bus-hire-mangalore",
    icon: BusFront,
  },
  {
    label: "Wedding Car Rental",
    meta: "Chauffeur cars & guest pickups",
    href: "/wedding-car-rental-mangalore",
    icon: Heart,
  },
];

const TOUR_MENU_ITEMS = [
  {
    label: "Coorg (Madikeri)",
    meta: "Approx. 135 km",
    note: "Coffee hills & Abbey Falls",
    href: "/mangalore-to-coorg-taxi",
  },
  {
    label: "Udupi & Manipal",
    meta: "Approx. 60 km",
    note: "Sri Krishna Matha & Malpe",
    href: "/mangalore-to-udupi-taxi",
  },
  {
    label: "Dharmasthala",
    meta: "Approx. 73 km",
    note: "Same-day darshan cabs",
    href: "/mangalore-to-dharmasthala-taxi",
  },
  {
    label: "Kukke Subramanya",
    meta: "Approx. 110 km",
    note: "Temple circuit & ghats",
    href: "/mangalore-to-kukke-subramanya-taxi",
  },
];

const MOBILE_PRIMARY_LINKS = [
  { label: "Home", href: "/", icon: MapPin },
  { label: "Fleet", href: "/fleet", icon: CarFront },
  { label: "Airport (IXE)", href: "/airport-taxi-mangalore", icon: Plane },
  { label: "Outstation", href: "/outstation-taxi-mangalore", icon: Navigation },
  { label: "About Us", href: "/about", icon: Compass },
  { label: "Contact", href: "/contact", icon: Phone },
];

type OpenMenu = "fleet" | "tours" | null;
type NavKey = "home" | "fleet" | "airport" | "outstation" | "tours" | "contact";

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const navPillId = useId();
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [hoveredKey, setHoveredKey] = useState<NavKey | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const isFleetActive =
    pathname.startsWith("/fleet") ||
    FLEET_MENU_ITEMS.some((item) => pathname.startsWith(item.href));

  const isTourActive = TOUR_MENU_ITEMS.some((item) =>
    pathname.startsWith(item.href)
  );

  // Hysteresis scroll check: locked header height guarantees zero vertical bounce
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled((prev) => (prev ? y > 36 : y > 56));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setHoveredKey(null);
  }, [pathname]);

  // Close dropdowns / drawer on outside click or Escape
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Lock background scroll while full-height mobile sheet is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  function openDropdown(menu: Exclude<OpenMenu, null>) {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setOpenMenu(menu);
  }

  function scheduleCloseDropdown() {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  }

  const quickWaUrl = buildWhatsAppUrl(
    "Hi TSM Travels, I need a cab in Mangalore. Please share the fare."
  );

  function handleDrawerLinkClick(href: string) {
    // Only close synchronously when staying on the current route;
    // for route changes let pathname effect close the drawer so mobile browsers never cancel navigation.
    if (href === pathname) {
      setMobileOpen(false);
    }
  }

  function renderHoverBackdrop(key: NavKey) {
    if (hoveredKey !== key || prefersReduced) return null;
    return (
      <m.span
        layoutId={`nav-hover-${navPillId}`}
        transition={{ duration: 0.2, ease: EASE }}
        className="pointer-events-none absolute inset-0 rounded-full bg-white/12"
        aria-hidden="true"
      />
    );
  }

  return (
    <>
      {/* Top dispatch bar scrolls away naturally above the sticky header */}
      <TopDispatchBar />

      <header
        className={`sticky top-0 z-50 w-full border-b bg-navy-950 transition-[box-shadow,border-color] duration-200 ${
          scrolled
            ? "border-white/18 shadow-[0_12px_32px_rgba(1,11,47,0.36)]"
            : "border-white/10"
        }`}
      >
        {/* Clean balanced header: Logo left, nav capsule right on desktop, Menu button right on mobile */}
        <div className="flex h-[64px] w-full items-center justify-between gap-3 px-5 sm:h-[72px] sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
          {/* Transparent TSM Travels WebP Logo */}
          <Link
            href="/"
            aria-label="TSM Travels Home"
            className="inline-flex w-fit shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <Image
              src={BUSINESS.logo.src}
              alt={BUSINESS.logo.alt}
              width={BUSINESS.logo.width}
              height={BUSINESS.logo.height}
              priority
              className={`h-9 w-auto origin-left object-contain transition-transform duration-200 sm:h-10 lg:h-11 ${
                scrolled ? "scale-[0.95]" : "scale-100"
              }`}
            />
          </Link>

          {/* Desktop Navigation Capsule with silky Framer Motion hover pill */}
          <nav
            ref={navRef}
            aria-label="Primary"
            onMouseLeave={() => {
              setHoveredKey(null);
              scheduleCloseDropdown();
            }}
            className="hidden items-center gap-0.5 rounded-full border border-white/14 bg-white/[0.06] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] lg:flex"
          >
            {/* Home */}
            <Link
              href="/"
              onMouseEnter={() => {
                setHoveredKey("home");
                setOpenMenu(null);
              }}
              className={`relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                pathname === "/"
                  ? "bg-white/15 font-semibold text-white"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {renderHoverBackdrop("home")}
              <span className="relative z-10">Home</span>
              {pathname === "/" ? (
                <span
                  aria-hidden="true"
                  className="relative z-10 ml-1.5 h-1.5 w-1.5 rounded-full bg-brand-red"
                />
              ) : null}
            </Link>

            {/* Fleet */}
            <div
              className="relative"
              onMouseEnter={() => {
                setHoveredKey("fleet");
                openDropdown("fleet");
              }}
            >
              <Link
                href="/fleet"
                className={`relative inline-flex min-h-[40px] items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                  isFleetActive || openMenu === "fleet"
                    ? "bg-white/15 font-semibold text-white"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {renderHoverBackdrop("fleet")}
                <span className="relative z-10">Fleet</span>
                <ChevronDown
                  strokeWidth={1.85}
                  className={`relative z-10 h-3.5 w-3.5 text-white/75 transition-transform duration-150 ${
                    openMenu === "fleet" ? "rotate-180 text-white" : ""
                  }`}
                  aria-hidden="true"
                />
              </Link>

              {openMenu === "fleet" ? (
                <div
                  role="menu"
                  aria-label="TSM Travels vehicle categories"
                  className="absolute left-0 top-full z-50 w-[340px] pt-3"
                >
                    <div className="overflow-hidden rounded-2xl border border-transparent bg-white p-2 text-ink shadow-[var(--shadow-menu)]">
                      <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold text-ink-muted">
                        Cabs, Tempo Travellers &amp; Buses
                      </p>
                      <div className="space-y-0.5">
                        {FLEET_MENU_ITEMS.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href;
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              role="menuitem"
                              onClick={() => setOpenMenu(null)}
                              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                                active
                                  ? "bg-mist font-semibold text-navy-950"
                                  : "text-ink hover:bg-mist"
                              }`}
                            >
                              <span
                                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-mist text-navy-950 transition-colors group-hover:bg-navy-950 group-hover:text-white"
                                aria-hidden="true"
                              >
                                <Icon strokeWidth={1.75} className="h-4 w-4" />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-semibold leading-tight text-ink">
                                  {item.label}
                                </span>
                                <span className="mt-0.5 block text-xs text-ink-muted">
                                  {item.meta}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      <div className="mt-2 border-t border-border-subtle pt-2">
                        <Link
                          href="/fleet"
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className="flex min-h-[40px] items-center justify-between rounded-xl px-3 text-xs font-semibold text-navy-800 hover:bg-mist"
                        >
                          <span>View all 6 vehicle categories</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                </div>
              ) : null}
            </div>

            {/* Airport Taxi */}
            <Link
              href="/airport-taxi-mangalore"
              onMouseEnter={() => {
                setHoveredKey("airport");
                setOpenMenu(null);
              }}
              className={`relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                pathname.startsWith("/airport-taxi-mangalore")
                  ? "bg-white/15 font-semibold text-white"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {renderHoverBackdrop("airport")}
              <span className="relative z-10">Airport Taxi</span>
              {pathname.startsWith("/airport-taxi-mangalore") ? (
                <span
                  aria-hidden="true"
                  className="relative z-10 ml-1.5 h-1.5 w-1.5 rounded-full bg-brand-red"
                />
              ) : null}
            </Link>

            {/* Outstation */}
            <Link
              href="/outstation-taxi-mangalore"
              onMouseEnter={() => {
                setHoveredKey("outstation");
                setOpenMenu(null);
              }}
              className={`relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                pathname.startsWith("/outstation-taxi-mangalore")
                  ? "bg-white/15 font-semibold text-white"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {renderHoverBackdrop("outstation")}
              <span className="relative z-10">Outstation</span>
              {pathname.startsWith("/outstation-taxi-mangalore") ? (
                <span
                  aria-hidden="true"
                  className="relative z-10 ml-1.5 h-1.5 w-1.5 rounded-full bg-brand-red"
                />
              ) : null}
            </Link>

            {/* Tours dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setHoveredKey("tours");
                openDropdown("tours");
              }}
            >
              <button
                type="button"
                aria-expanded={openMenu === "tours"}
                aria-haspopup="menu"
                onClick={() =>
                  setOpenMenu((prev) => (prev === "tours" ? null : "tours"))
                }
                className={`relative inline-flex min-h-[40px] cursor-pointer touch-manipulation items-center gap-1 rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                  isTourActive || openMenu === "tours"
                    ? "bg-white/15 font-semibold text-white"
                    : "text-white/85 hover:text-white"
                }`}
              >
                {renderHoverBackdrop("tours")}
                <span className="relative z-10">Tours</span>
                <ChevronDown
                  strokeWidth={1.85}
                  className={`relative z-10 h-3.5 w-3.5 text-white/75 transition-transform duration-150 ${
                    openMenu === "tours" ? "rotate-180 text-white" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openMenu === "tours" ? (
                <div
                  role="menu"
                  aria-label="Popular Mangalore tour routes"
                  className="absolute right-0 top-full z-50 w-[400px] pt-3"
                >
                    <div className="overflow-hidden rounded-2xl border border-transparent bg-white p-2 text-ink shadow-[var(--shadow-menu)]">
                      <p className="px-3 pb-1.5 pt-1 text-[11px] font-semibold text-ink-muted">
                        Popular Mangalore Tour &amp; Temple Routes
                      </p>
                      <div className="grid grid-cols-2 gap-1">
                        {TOUR_MENU_ITEMS.map((tour) => {
                          const active = pathname === tour.href;
                          return (
                            <Link
                              key={tour.href}
                              href={tour.href}
                              role="menuitem"
                              onClick={() => setOpenMenu(null)}
                              className={`flex flex-col justify-between rounded-xl p-3 transition-colors ${
                                active
                                  ? "bg-mist font-semibold text-navy-950"
                                  : "text-ink hover:bg-mist"
                              }`}
                            >
                              <span className="text-sm font-semibold leading-snug text-ink">
                                {tour.label}
                              </span>
                              <span className="mt-0.5 text-xs text-ink-muted">
                                {tour.note}
                              </span>
                              <span className="mt-2 inline-flex w-fit rounded-full bg-white px-2 py-0.5 text-[11px] font-semibold tabular-nums text-navy-800 ring-1 ring-border-subtle">
                                {tour.meta}
                              </span>
                            </Link>
                          );
                        })}
                      </div>

                      <div className="mt-2 flex items-center justify-between gap-2 border-t border-border-subtle pt-2">
                        <Link
                          href="/outstation-taxi-mangalore"
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className="inline-flex min-h-[38px] items-center gap-1 rounded-xl px-3 text-xs font-semibold text-navy-800 hover:bg-mist"
                        >
                          <span>All 11 routes</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={quickWaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => {
                            setOpenMenu(null);
                            trackEvent("whatsapp_click", {
                              location: "header_tours_menu",
                              label: "Custom tour quote",
                            });
                          }}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-whatsapp px-3.5 text-xs font-semibold text-white hover:opacity-95"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" />
                          <span>Ask tour fare</span>
                        </a>
                      </div>
                    </div>
                </div>
              ) : null}
            </div>

            {/* Contact */}
            <Link
              href="/contact"
              onMouseEnter={() => {
                setHoveredKey("contact");
                setOpenMenu(null);
              }}
              className={`relative inline-flex min-h-[40px] items-center rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                pathname.startsWith("/contact")
                  ? "bg-white/15 font-semibold text-white"
                  : "text-white/85 hover:text-white"
              }`}
            >
              {renderHoverBackdrop("contact")}
              <span className="relative z-10">Contact</span>
              {pathname.startsWith("/contact") ? (
                <span
                  aria-hidden="true"
                  className="relative z-10 ml-1.5 h-1.5 w-1.5 rounded-full bg-brand-red"
                />
              ) : null}
            </Link>
          </nav>

          {/* Mobile/Tablet Menu toggle only — WhatsApp & Call moved to desktop bottom-right dock */}
          <button
            type="button"
            aria-label={
              mobileOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="relative z-10 inline-flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/18 bg-white/[0.08] text-white transition-colors hover:bg-navy-800 active:scale-95 focus-visible:outline-2 focus-visible:outline-white lg:hidden"
          >
            {mobileOpen ? (
              <X className="pointer-events-none h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="pointer-events-none h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Subtle 2px scroll-reading progress indicator */}
        <ScrollProgressBar />
      </header>

      {/* Full-Viewport Mobile Slide-Over Sheet rendered via Portal with pure CSS transitions */}
      {mounted
        ? createPortal(
            <div
              aria-hidden={!mobileOpen}
              className={`fixed inset-0 z-[9999] h-[100dvh] max-h-[100dvh] transition-opacity duration-200 lg:hidden ${
                mobileOpen
                  ? "pointer-events-auto opacity-100"
                  : "pointer-events-none opacity-0"
              }`}
            >
              {/* Dimmed backdrop — tap to close */}
              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                aria-label="Close mobile menu"
                onClick={() => setMobileOpen(false)}
                className="absolute inset-0 z-0 h-full w-full cursor-pointer touch-manipulation bg-navy-950/75 backdrop-blur-xs"
              />

              {/* Slide-in Drawer Panel (pure GPU CSS transform, zero JS animation stall) */}
              <nav
                id="mobile-nav-drawer"
                aria-label="Mobile navigation"
                className={`absolute inset-y-0 right-0 z-10 flex h-[100dvh] max-h-[100dvh] w-[min(90vw,390px)] flex-col border-l border-white/15 bg-navy-950 text-white shadow-[0_0_40px_oklch(0_0_0/0.5)] transition-transform duration-300 ease-out ${
                  mobileOpen ? "translate-x-0" : "translate-x-full"
                }`}
              >
                {/* Drawer top bar */}
                <div className="flex h-[64px] shrink-0 items-center justify-between border-b border-white/10 px-4">
                  <Link
                    href="/"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => handleDrawerLinkClick("/")}
                    aria-label="TSM Travels Home"
                  >
                    <Image
                      src={BUSINESS.logo.src}
                      alt={BUSINESS.logo.alt}
                      width={BUSINESS.logo.width}
                      height={BUSINESS.logo.height}
                      className="h-9 w-auto object-contain"
                    />
                  </Link>
                  <button
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    aria-label="Close navigation menu"
                    onClick={() => setMobileOpen(false)}
                    className="inline-flex h-11 w-11 cursor-pointer touch-manipulation items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-navy-800 active:scale-95"
                  >
                    <X className="pointer-events-none h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                {/* Scrollable menu body with overscroll-contain */}
                <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-4 py-4">
                  {/* Primary pages grid */}
                  <div>
                    <p className="px-1 text-[11px] font-semibold text-white/60">
                      Navigation
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {MOBILE_PRIMARY_LINKS.map((item) => {
                        const Icon = item.icon;
                        const isActive =
                          item.href === "/"
                            ? pathname === "/"
                            : pathname.startsWith(item.href);

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            tabIndex={mobileOpen ? 0 : -1}
                            onClick={() => handleDrawerLinkClick(item.href)}
                            className={`flex min-h-[46px] touch-manipulation items-center gap-2.5 rounded-xl border px-3 text-sm font-medium transition-colors ${
                              isActive
                                ? "border-brand-red/75 bg-navy-800/85 font-semibold text-white"
                                : "border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                            }`}
                          >
                            <Icon
                              strokeWidth={1.85}
                              className="h-4 w-4 shrink-0 text-brand-red"
                              aria-hidden="true"
                            />
                            <span className="truncate">{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Popular Tours */}
                  <div className="border-t border-white/10 pt-4">
                    <p className="px-1 text-[11px] font-semibold text-white/60">
                      Popular tours &amp; temple routes
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {TOUR_MENU_ITEMS.map((tour) => {
                        const active = pathname === tour.href;
                        return (
                          <Link
                            key={tour.href}
                            href={tour.href}
                            tabIndex={mobileOpen ? 0 : -1}
                            onClick={() => handleDrawerLinkClick(tour.href)}
                            className={`flex min-h-[52px] touch-manipulation flex-col justify-center rounded-xl border px-3 py-2 text-xs transition-colors ${
                              active
                                ? "border-brand-red/75 bg-navy-800/80 font-semibold text-white"
                                : "border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                            }`}
                          >
                            <span className="font-semibold leading-tight">
                              {tour.label}
                            </span>
                            <span className="mt-0.5 text-[11px] tabular-nums text-white/65">
                              {tour.meta.replace("Approx. ", "")}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Vehicles & Group Hire */}
                  <div className="border-t border-white/10 pt-4">
                    <p className="px-1 text-[11px] font-semibold text-white/60">
                      Vehicles &amp; group hire
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {FLEET_MENU_ITEMS.map((item) => {
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            tabIndex={mobileOpen ? 0 : -1}
                            onClick={() => handleDrawerLinkClick(item.href)}
                            className={`flex min-h-[46px] touch-manipulation items-center rounded-xl border px-3 text-xs font-medium transition-colors ${
                              active
                                ? "border-brand-red/75 bg-navy-800/80 font-semibold text-white"
                                : "border-white/10 bg-white/5 text-white/90 hover:bg-white/10"
                            }`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Hampankatta Office badge */}
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-white/80">
                    <p className="flex items-start gap-2">
                      <MapPin
                        strokeWidth={1.85}
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-red"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS.addressLine}</span>
                    </p>
                  </div>
                </div>

                {/* Pinned bottom action bar inside mobile sheet */}
                <div className="shrink-0 border-t border-white/10 bg-[#000824] p-3.5 pb-[max(0.875rem,env(safe-area-inset-bottom))]">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={BUSINESS.telHref}
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={() => {
                        setMobileOpen(false);
                        trackEvent("call_click", {
                          location: "mobile_drawer",
                          label: BUSINESS.phoneDisplay,
                        });
                      }}
                      className="inline-flex min-h-[46px] touch-manipulation items-center justify-center gap-1.5 rounded-xl bg-red-cta px-3 text-sm font-semibold text-white"
                    >
                      <Phone strokeWidth={2} className="h-4 w-4" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                    <a
                      href={quickWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={() => {
                        setMobileOpen(false);
                        trackEvent("whatsapp_click", {
                          location: "mobile_drawer",
                          label: "WhatsApp",
                        });
                      }}
                      className="inline-flex min-h-[46px] touch-manipulation items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3 text-sm font-semibold text-white"
                    >
                      <WhatsAppIcon className="h-4 w-4 shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </nav>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
