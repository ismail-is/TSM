"use client";

import { useEffect, useId, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import {
  ArrowLeftRight,
  ArrowUpDown,
  Building2,
  Bus,
  BusFront,
  Calendar,
  CarFront,
  Clock,
  Compass,
  Minus,
  Navigation,
  Phone,
  Plane,
  Plus,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { BOOKING_VEHICLE_OPTIONS } from "@/data/fleet";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

const TRIP_TYPE_ITEMS = [
  { value: "Airport (IXE)", label: "Airport (IXE)", short: "Airport", icon: Plane },
  { value: "Outstation", label: "Outstation", short: "Outstation", icon: Navigation },
  { value: "Local", label: "Local", short: "Local", icon: Building2 },
  { value: "Tour", label: "Tour", short: "Tour", icon: Compass },
] as const;

type TripType = (typeof TRIP_TYPE_ITEMS)[number]["value"];

interface QuickRoutePreset {
  label: string;
  pickup: string;
  drop: string;
}

const QUICK_ROUTE_PRESETS: Record<TripType, QuickRoutePreset[]> = {
  "Airport (IXE)": [
    {
      label: "IXE Airport → Hampankatta",
      pickup: "Mangalore Airport (IXE)",
      drop: "Hampankatta, Mangalore",
    },
    {
      label: "IXE Airport → Manipal / Udupi",
      pickup: "Mangalore Airport (IXE)",
      drop: "Manipal / Udupi",
    },
    {
      label: "Hampankatta → IXE Airport",
      pickup: "Hampankatta, Mangalore",
      drop: "Mangalore Airport (IXE)",
    },
  ],
  Outstation: [
    { label: "Mangalore → Udupi", pickup: "Mangalore", drop: "Udupi / Manipal" },
    { label: "Mangalore → Coorg", pickup: "Mangalore", drop: "Coorg (Madikeri)" },
    { label: "Mangalore → Bangalore", pickup: "Mangalore", drop: "Bangalore" },
    { label: "Mangalore → Goa", pickup: "Mangalore", drop: "Goa" },
  ],
  Local: [
    { label: "Hampankatta → Surathkal", pickup: "Hampankatta", drop: "Surathkal" },
    { label: "Hampankatta → Ullal", pickup: "Hampankatta", drop: "Ullal" },
    {
      label: "Central Station → IXE Airport",
      pickup: "Mangalore Central Railway Station",
      drop: "Mangalore Airport (IXE)",
    },
  ],
  Tour: [
    {
      label: "Dharmasthala + Kukke",
      pickup: "Mangalore",
      drop: "Dharmasthala & Kukke Subramanya",
    },
    {
      label: "Mangalore → Coorg Tour",
      pickup: "Mangalore",
      drop: "Coorg (Madikeri)",
    },
    {
      label: "Mangalore → Bekal Fort",
      pickup: "Mangalore",
      drop: "Bekal Fort, Kasaragod",
    },
  ],
};

const VEHICLE_CARDS = [
  { value: BOOKING_VEHICLE_OPTIONS[0], name: "Sedan", seats: "4 seats", icon: CarFront },
  { value: BOOKING_VEHICLE_OPTIONS[1], name: "Ertiga", seats: "6 seats", icon: CarFront },
  { value: BOOKING_VEHICLE_OPTIONS[2], name: "Innova Crysta", seats: "6–7 seats", icon: CarFront },
  { value: BOOKING_VEHICLE_OPTIONS[3], name: "Tempo Traveller", seats: "12 seats", icon: Bus },
  { value: BOOKING_VEHICLE_OPTIONS[4], name: "Mini Bus", seats: "22 seats", icon: BusFront },
  { value: BOOKING_VEHICLE_OPTIONS[5], name: "Bus", seats: "25–49 seats", icon: BusFront },
] as const;

const TIME_PRESETS = [
  { label: "6 AM", value: "06:00" },
  { label: "9 AM", value: "09:00" },
  { label: "2 PM", value: "14:00" },
  { label: "6 PM", value: "18:00" },
] as const;

interface FormValues {
  tripType: TripType;
  pickup: string;
  drop: string;
  date: string;
  time: string;
  passengers: string;
  vehicle: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface QuickBookingFormProps {
  defaultTripType?: TripType;
  defaultDrop?: string;
  defaultVehicle?: string;
  heading?: string;
  overlapHero?: boolean;
}

function getLocalIsoDate(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getSuggestedTime(): string {
  const d = new Date();
  d.setHours(d.getHours() + 1, 0, 0, 0);
  const hh = String(d.getHours()).padStart(2, "0");
  return `${hh}:00`;
}

function suggestVehicleForPassengers(count: number): string {
  if (count <= 4) return BOOKING_VEHICLE_OPTIONS[0];
  if (count <= 6) return BOOKING_VEHICLE_OPTIONS[1];
  if (count <= 7) return BOOKING_VEHICLE_OPTIONS[2];
  if (count <= 12) return BOOKING_VEHICLE_OPTIONS[3];
  if (count <= 22) return BOOKING_VEHICLE_OPTIONS[4];
  return BOOKING_VEHICLE_OPTIONS[5];
}

function formatReadableDate(iso: string, todayIso: string, tomorrowIso: string): string {
  if (!iso) return "Pick date";
  if (iso === todayIso) return "Today";
  if (iso === tomorrowIso) return "Tomorrow";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}`;
}

export function QuickBookingForm({
  defaultTripType = "Airport (IXE)",
  defaultDrop = "",
  defaultVehicle = BOOKING_VEHICLE_OPTIONS[0],
  heading = "Ask your fare on WhatsApp",
  overlapHero = false,
}: QuickBookingFormProps) {
  const prefersReduced = useReducedMotion();
  const tripTypeGroupId = useId();
  const [vehicleManuallyChosen, setVehicleManuallyChosen] = useState(false);
  const [todayIso, setTodayIso] = useState("");
  const [tomorrowIso, setTomorrowIso] = useState("");

  const [values, setValues] = useState<FormValues>({
    tripType: defaultTripType,
    pickup: "",
    drop: defaultDrop,
    date: "",
    time: "",
    passengers: "2",
    vehicle: defaultVehicle,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  // Hydration-safe smart defaults: pre-fill Today + next full hour so mobile booking takes 2 taps
  useEffect(() => {
    const today = getLocalIsoDate(0);
    const tomorrow = getLocalIsoDate(1);
    const nextHour = getSuggestedTime();
    setTodayIso(today);
    setTomorrowIso(tomorrow);
    setValues((prev) => ({
      ...prev,
      date: prev.date || today,
      time: prev.time || nextHour,
    }));
  }, []);

  const pickupRef = useRef<HTMLInputElement>(null);
  const dropRef = useRef<HTMLInputElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const timeRef = useRef<HTMLInputElement>(null);
  const passengersRef = useRef<HTMLInputElement>(null);

  function updateField<K extends keyof FormValues>(
    field: K,
    value: FormValues[K]
  ) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }

  function applyQuickRoute(preset: QuickRoutePreset) {
    setValues((prev) => ({
      ...prev,
      pickup: preset.pickup,
      drop: preset.drop,
    }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next.pickup;
      delete next.drop;
      return next;
    });
  }

  function updatePassengers(nextCount: number) {
    const clamped = Math.max(1, Math.min(49, nextCount));
    setValues((prev) => ({
      ...prev,
      passengers: String(clamped),
      vehicle: vehicleManuallyChosen
        ? prev.vehicle
        : suggestVehicleForPassengers(clamped),
    }));
    if (errors.passengers) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.passengers;
        return next;
      });
    }
  }

  function swapLocations() {
    setValues((prev) => ({
      ...prev,
      pickup: prev.drop,
      drop: prev.pickup,
    }));
  }

  function validate(current: FormValues): FormErrors {
    const nextErrors: FormErrors = {};

    if (!current.pickup.trim() || current.pickup.trim().length < 2) {
      nextErrors.pickup = "Enter or tap a pickup location.";
    }
    if (!current.drop.trim() || current.drop.trim().length < 2) {
      nextErrors.drop = "Enter or tap your drop destination.";
    }
    if (!current.date) {
      nextErrors.date = "Choose your travel date.";
    }
    if (!current.time) {
      nextErrors.time = "Choose your pickup time.";
    }

    const paxCount = Number(current.passengers);
    if (
      !current.passengers.trim() ||
      Number.isNaN(paxCount) ||
      !Number.isInteger(paxCount) ||
      paxCount < 1 ||
      paxCount > 49
    ) {
      nextErrors.passengers = "Enter passengers between 1 and 49.";
    }

    if (!current.vehicle) {
      nextErrors.vehicle = "Choose a vehicle type.";
    }

    return nextErrors;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedUrl(null);
      if (validationErrors.pickup) pickupRef.current?.focus();
      else if (validationErrors.drop) dropRef.current?.focus();
      else if (validationErrors.date) dateRef.current?.focus();
      else if (validationErrors.time) timeRef.current?.focus();
      else if (validationErrors.passengers) passengersRef.current?.focus();
      return;
    }

    const message = [
      "Hi TSM Travels, please share the fare for this trip:",
      `Trip type: ${values.tripType}`,
      `Pickup: ${values.pickup.trim()}`,
      `Drop: ${values.drop.trim()}`,
      `Date: ${values.date}`,
      `Time: ${values.time}`,
      `Passengers: ${values.passengers}`,
      `Vehicle: ${values.vehicle}`,
    ].join("\n");

    const waUrl = buildWhatsAppUrl(message);
    setSubmittedUrl(waUrl);

    trackEvent("booking_form_submit", {
      location: "quick_booking_box",
      trip_type: values.tripType,
      vehicle: values.vehicle,
    });
    trackEvent("whatsapp_click", {
      location: "quick_booking_box",
      label: values.tripType,
    });

    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  const paxNum = Math.max(1, Math.min(49, Number(values.passengers) || 1));
  const activePresets = QUICK_ROUTE_PRESETS[values.tripType];
  const shortVehicleName =
    VEHICLE_CARDS.find((c) => c.value === values.vehicle)?.name ??
    values.vehicle;

  return (
    <section
      id="book"
      aria-labelledby="quick-booking-heading"
      className={
        overlapHero
          ? "relative z-20 scroll-mt-20 bg-white pb-6 pt-0 sm:pb-10"
          : "scroll-mt-20 bg-mist py-12 sm:py-14"
      }
    >
      <div
        className={`w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28 ${
          overlapHero ? "-mt-10 sm:-mt-12 lg:-mt-16" : ""
        }`}
      >
        <m.div
          data-motion-reveal
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.3, ease: EASE }}
          className="overflow-hidden rounded-[22px] border border-border-subtle/80 bg-white shadow-[var(--shadow-dock)]"
        >
          {/* Top Bar: Crisp Navy-Tinted Header + Segmented Pill Trip Switcher */}
          <div className="border-b border-border-subtle bg-mist/60 px-4 py-4 sm:px-6 lg:px-7">
            <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2
                  id="quick-booking-heading"
                  className="font-heading text-lg font-bold text-navy-950 sm:text-xl"
                >
                  {heading}
                </h2>
                <p className="mt-0.5 text-xs text-ink-muted sm:text-sm">
                  No login or payment — tap a quick route or type your own and
                  get your fare on WhatsApp.
                </p>
              </div>

              {/* Tactile 4-tab pill switcher (concentric radii: outer 14px = inner 9px + 4px pad + 1px border) */}
              <div
                role="group"
                aria-label="Trip type"
                className="grid grid-cols-4 gap-1 rounded-[14px] border border-border-subtle bg-white p-1 shadow-xs sm:inline-flex sm:shrink-0 sm:items-center"
              >
                {TRIP_TYPE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const selected = values.tripType === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => updateField("tripType", item.value)}
                      aria-pressed={selected}
                      className={`relative inline-flex min-h-[42px] cursor-pointer flex-col items-center justify-center gap-0.5 overflow-hidden whitespace-nowrap rounded-[9px] px-1.5 py-1 text-[11px] font-semibold transition-colors sm:flex-row sm:gap-1.5 sm:px-3.5 sm:text-sm ${
                        selected
                          ? "text-white"
                          : "text-ink-muted hover:bg-mist hover:text-navy-950"
                      }`}
                    >
                      {selected ? (
                        <m.span
                          layoutId={
                            prefersReduced
                              ? undefined
                              : `trip-pill-${tripTypeGroupId}`
                          }
                          transition={{ duration: 0.2, ease: EASE }}
                          className="absolute inset-0 rounded-[9px] bg-navy-950"
                          aria-hidden="true"
                        />
                      ) : null}
                      <Icon
                        strokeWidth={selected ? 2 : 1.75}
                        className={`relative z-10 h-4 w-4 shrink-0 ${
                          selected ? "text-brand-red" : "text-navy-800"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="relative z-10 sm:hidden">
                        {item.short}
                      </span>
                      <span className="relative z-10 hidden sm:inline">
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 1-Tap Popular Route Fillers (1 tap sets BOTH Pickup and Drop!) */}
            <div className="no-scrollbar mt-3.5 flex items-center gap-2 overflow-x-auto pb-0.5">
              <span className="shrink-0 text-[11px] font-semibold text-ink-muted">
                Quick fill:
              </span>
              {activePresets.map((preset) => {
                const isSelected =
                  values.pickup === preset.pickup &&
                  values.drop === preset.drop;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => applyQuickRoute(preset)}
                    className={`inline-flex min-h-[34px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-3 text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-navy-950 bg-navy-950 text-white"
                        : "border-border-subtle bg-white text-navy-950 hover:border-navy-800 hover:bg-mist"
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 p-4 sm:space-y-5 sm:p-6 lg:p-7"
          >
            {/* Step 1: Unified Connected Route Card (Uber / MakeMyTrip tactile feel) */}
            <div>
              <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-mist/40 md:grid md:grid-cols-2 md:divide-x md:divide-border-subtle">
                {/* Pickup cell */}
                <div
                  className={`relative flex min-h-[68px] items-center gap-3 px-4 py-2.5 transition-colors focus-within:bg-white ${
                    errors.pickup ? "bg-red-cta/[0.04]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-cta/12"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-red-cta" />
                  </span>
                  <div className="min-w-0 flex-1 pr-8 md:pr-4">
                    <label
                      htmlFor="booking-pickup"
                      className="block text-[11px] font-semibold text-ink-muted"
                    >
                      Pickup from <span className="text-red-cta">*</span>
                    </label>
                    <input
                      ref={pickupRef}
                      id="booking-pickup"
                      name="pickup"
                      type="text"
                      autoComplete="street-address"
                      placeholder="Area, hotel or IXE Airport"
                      value={values.pickup}
                      onChange={(e) => updateField("pickup", e.target.value)}
                      aria-invalid={Boolean(errors.pickup)}
                      aria-describedby={
                        errors.pickup ? "booking-pickup-error" : undefined
                      }
                      className="mt-0.5 block w-full min-w-0 bg-transparent text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-muted/65 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Mobile horizontal divider */}
                <div
                  aria-hidden="true"
                  className="mx-4 h-px bg-border-subtle md:hidden"
                />

                {/* Floating Swap Button — right-aligned on mobile, centered on desktop */}
                <button
                  type="button"
                  onClick={swapLocations}
                  aria-label="Swap pickup and drop locations"
                  title="Swap pickup and drop"
                  className="absolute right-3.5 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-[var(--shadow-pill)] transition-transform hover:border-navy-800 hover:bg-mist active:scale-95 md:left-1/2 md:right-auto md:-translate-x-1/2"
                >
                  <ArrowUpDown
                    strokeWidth={2}
                    className="h-4 w-4 md:hidden"
                    aria-hidden="true"
                  />
                  <ArrowLeftRight
                    strokeWidth={2}
                    className="hidden h-4 w-4 md:block"
                    aria-hidden="true"
                  />
                </button>

                {/* Drop cell */}
                <div
                  className={`relative flex min-h-[68px] items-center gap-3 px-4 py-2.5 transition-colors focus-within:bg-white md:pl-8 ${
                    errors.drop ? "bg-red-cta/[0.04]" : ""
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-800/12"
                  >
                    <Navigation
                      strokeWidth={2.2}
                      className="h-3.5 w-3.5 text-navy-800"
                    />
                  </span>
                  <div className="min-w-0 flex-1 pr-8 md:pr-0">
                    <label
                      htmlFor="booking-drop"
                      className="block text-[11px] font-semibold text-ink-muted"
                    >
                      Drop to <span className="text-red-cta">*</span>
                    </label>
                    <input
                      ref={dropRef}
                      id="booking-drop"
                      name="drop"
                      type="text"
                      placeholder="Destination, temple or city"
                      value={values.drop}
                      onChange={(e) => updateField("drop", e.target.value)}
                      aria-invalid={Boolean(errors.drop)}
                      aria-describedby={
                        errors.drop ? "booking-drop-error" : undefined
                      }
                      className="mt-0.5 block w-full min-w-0 bg-transparent text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-muted/65 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Inline clear route errors if missing */}
              {errors.pickup || errors.drop ? (
                <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 px-1">
                  {errors.pickup ? (
                    <p
                      id="booking-pickup-error"
                      role="alert"
                      className="text-xs font-semibold text-red-cta"
                    >
                      {errors.pickup}
                    </p>
                  ) : null}
                  {errors.drop ? (
                    <p
                      id="booking-drop-error"
                      role="alert"
                      className="text-xs font-semibold text-red-cta"
                    >
                      {errors.drop}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Step 2: Compact Schedule & Passenger Strip (Date | Time | Passengers) */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
              {/* Date card */}
              <div
                className={`min-w-0 rounded-2xl border bg-mist/40 px-3.5 py-2.5 transition-colors focus-within:border-navy-800 focus-within:bg-white lg:col-span-4 ${
                  errors.date ? "border-red-cta" : "border-border-subtle"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="booking-date"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted"
                  >
                    <Calendar className="h-3.5 w-3.5 text-navy-800" aria-hidden="true" />
                    <span>
                      Travel date <span className="text-red-cta">*</span>
                    </span>
                  </label>
                  <div className="flex gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        updateField("date", todayIso || getLocalIsoDate(0))
                      }
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        todayIso && values.date === todayIso
                          ? "bg-navy-950 text-white"
                          : "bg-white text-navy-950 ring-1 ring-border-subtle hover:bg-mist"
                      }`}
                    >
                      Today
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        updateField("date", tomorrowIso || getLocalIsoDate(1))
                      }
                      className={`cursor-pointer rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        tomorrowIso && values.date === tomorrowIso
                          ? "bg-navy-950 text-white"
                          : "bg-white text-navy-950 ring-1 ring-border-subtle hover:bg-mist"
                      }`}
                    >
                      Tomorrow
                    </button>
                  </div>
                </div>
                <input
                  ref={dateRef}
                  id="booking-date"
                  name="date"
                  type="date"
                  min={todayIso || undefined}
                  value={values.date}
                  onChange={(e) => updateField("date", e.target.value)}
                  aria-invalid={Boolean(errors.date)}
                  aria-describedby={
                    errors.date ? "booking-date-error" : undefined
                  }
                  className="mt-1 block min-h-[36px] w-full min-w-0 max-w-full bg-transparent text-base font-semibold text-ink focus:outline-none"
                />
                {errors.date ? (
                  <p
                    id="booking-date-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-cta"
                  >
                    {errors.date}
                  </p>
                ) : null}
              </div>

              {/* Pickup time card */}
              <div
                className={`min-w-0 rounded-2xl border bg-mist/40 px-3.5 py-2.5 transition-colors focus-within:border-navy-800 focus-within:bg-white lg:col-span-5 ${
                  errors.time ? "border-red-cta" : "border-border-subtle"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <label
                    htmlFor="booking-time"
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted"
                  >
                    <Clock className="h-3.5 w-3.5 text-navy-800" aria-hidden="true" />
                    <span>
                      Pickup time <span className="text-red-cta">*</span>
                    </span>
                  </label>
                  <div className="flex flex-wrap gap-1">
                    {TIME_PRESETS.map((tp) => (
                      <button
                        key={tp.value}
                        type="button"
                        onClick={() => updateField("time", tp.value)}
                        className={`cursor-pointer rounded-full px-2 py-0.5 text-[11px] font-semibold transition-colors ${
                          values.time === tp.value
                            ? "bg-navy-950 text-white"
                            : "bg-white text-navy-950 ring-1 ring-border-subtle hover:bg-mist"
                        }`}
                      >
                        {tp.label}
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  ref={timeRef}
                  id="booking-time"
                  name="time"
                  type="time"
                  value={values.time}
                  onChange={(e) => updateField("time", e.target.value)}
                  aria-invalid={Boolean(errors.time)}
                  aria-describedby={
                    errors.time ? "booking-time-error" : undefined
                  }
                  className="mt-1 block min-h-[36px] w-full min-w-0 max-w-full bg-transparent text-base font-semibold text-ink focus:outline-none"
                />
                {errors.time ? (
                  <p
                    id="booking-time-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-cta"
                  >
                    {errors.time}
                  </p>
                ) : null}
              </div>

              {/* Passengers stepper card */}
              <div
                className={`min-w-0 rounded-2xl border bg-mist/40 px-3.5 py-2.5 sm:col-span-2 lg:col-span-3 ${
                  errors.passengers ? "border-red-cta" : "border-border-subtle"
                }`}
              >
                <label
                  htmlFor="booking-passengers"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-ink-muted"
                >
                  <Users className="h-3.5 w-3.5 text-navy-800" aria-hidden="true" />
                  <span>
                    Passengers <span className="text-red-cta">*</span>
                  </span>
                </label>
                <div className="mt-1 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    aria-label="Decrease passengers"
                    disabled={paxNum <= 1}
                    onClick={() => updatePassengers(paxNum - 1)}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-xs transition-colors hover:border-navy-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Minus className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <input
                    ref={passengersRef}
                    id="booking-passengers"
                    name="passengers"
                    type="number"
                    min={1}
                    max={49}
                    inputMode="numeric"
                    value={values.passengers}
                    onChange={(e) => {
                      const raw = e.target.value;
                      updateField("passengers", raw);
                      const n = Number(raw);
                      if (
                        !vehicleManuallyChosen &&
                        Number.isInteger(n) &&
                        n >= 1 &&
                        n <= 49
                      ) {
                        updateField("vehicle", suggestVehicleForPassengers(n));
                      }
                    }}
                    aria-invalid={Boolean(errors.passengers)}
                    aria-describedby={
                      errors.passengers ? "booking-passengers-error" : undefined
                    }
                    className="h-9 w-full min-w-0 bg-transparent text-center font-heading text-lg font-bold tabular-nums text-navy-950 focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase passengers"
                    disabled={paxNum >= 49}
                    onClick={() => updatePassengers(paxNum + 1)}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-white text-navy-950 shadow-xs transition-colors hover:border-navy-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {errors.passengers ? (
                  <p
                    id="booking-passengers-error"
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-cta"
                  >
                    {errors.passengers}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Step 3: Tactile 1-Tap Visual Vehicle Selector Strip (thumb-swipeable on mobile!) */}
            <div>
              <p className="text-xs font-semibold text-ink-muted">
                Choose cab or bus{" "}
                <span className="font-normal text-ink-muted/80">
                  (auto-matched to passenger count)
                </span>
              </p>
              <div
                role="radiogroup"
                aria-label="Vehicle type"
                className="no-scrollbar mt-2 flex gap-2 overflow-x-auto pb-1 lg:grid lg:grid-cols-6"
              >
                {VEHICLE_CARDS.map((cab) => {
                  const Icon = cab.icon;
                  const active = values.vehicle === cab.value;
                  return (
                    <button
                      key={cab.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setVehicleManuallyChosen(true);
                        updateField("vehicle", cab.value);
                      }}
                      className={`flex min-h-[56px] min-w-[126px] shrink-0 cursor-pointer flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-all lg:min-w-0 ${
                        active
                          ? "border-navy-950 bg-navy-950 text-white shadow-xs"
                          : "border-border-subtle bg-white text-ink hover:border-navy-800 hover:bg-mist/70"
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-1.5">
                        <Icon
                          strokeWidth={1.85}
                          className={`h-4 w-4 shrink-0 ${
                            active ? "text-brand-red" : "text-navy-800"
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={`text-[11px] font-semibold tabular-nums ${
                            active ? "text-white/80" : "text-ink-muted"
                          }`}
                        >
                          {cab.seats}
                        </span>
                      </span>
                      <span className="mt-1 truncate text-xs font-bold leading-tight sm:text-sm">
                        {cab.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Live Trip Summary Bar + High-Contrast WhatsApp & Call CTAs */}
            <div className="flex flex-col gap-3 rounded-2xl border border-border-subtle bg-mist/60 p-3.5 sm:p-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="min-w-0">
                <p className="font-heading text-sm font-bold text-navy-950">
                  {values.tripType}, {shortVehicleName} for{" "}
                  {values.passengers || "1"}{" "}
                  {Number(values.passengers) === 1 ? "person" : "people"},{" "}
                  {formatReadableDate(values.date, todayIso, tomorrowIso)}
                </p>
                <p className="mt-0.5 truncate text-xs text-ink-muted sm:text-sm">
                  {values.pickup.trim() || "Tap a quick route or enter pickup"}{" "}
                  → {values.drop.trim() || "drop destination"}
                </p>
              </div>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <m.button
                  type="submit"
                  whileTap={prefersReduced ? undefined : { scale: 0.97 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-whatsapp pl-5 pr-6 text-sm font-semibold text-white shadow-[0_6px_18px_oklch(0_0_0/0.16)] transition-opacity hover:opacity-95 sm:w-auto sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Ask Fare on WhatsApp</span>
                </m.button>

                <a
                  href={BUSINESS.telHref}
                  onClick={() =>
                    trackEvent("call_click", {
                      location: "quick_booking_box",
                      label: BUSINESS.phoneDisplay,
                    })
                  }
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border border-border-subtle bg-white pl-4 pr-5 text-sm font-semibold text-navy-950 transition-colors hover:border-navy-800 hover:bg-mist sm:w-auto"
                >
                  <Phone
                    strokeWidth={2}
                    className="h-4 w-4 shrink-0 text-red-cta"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    Call {BUSINESS.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            {submittedUrl ? (
              <p
                role="status"
                className="rounded-xl border border-whatsapp/30 bg-mist px-4 py-3 text-sm text-ink"
              >
                Your WhatsApp message is ready. If WhatsApp did not open,{" "}
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-whatsapp underline underline-offset-4"
                >
                  open WhatsApp here
                </a>
                .
              </p>
            ) : null}
          </form>
        </m.div>
      </div>
    </section>
  );
}
