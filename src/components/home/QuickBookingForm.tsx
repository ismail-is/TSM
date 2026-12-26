"use client";

import { useEffect, useId, useRef, useState } from "react";
import { m, useReducedMotion } from "motion/react";
import {
  ArrowLeftRight,
  ChevronDown,
  Minus,
  Phone,
  Plus,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { BOOKING_VEHICLE_OPTIONS } from "@/data/fleet";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

const TRIP_TYPE_ITEMS = [
  { value: "Airport (IXE)", label: "Airport (IXE)", short: "Airport" },
  { value: "Outstation", label: "Outstation", short: "Outstation" },
  { value: "Local", label: "Local", short: "Local" },
  { value: "Tour", label: "Tour", short: "Tour" },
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
    {
      label: "Mangalore → Udupi",
      pickup: "Mangalore",
      drop: "Udupi / Manipal",
    },
    {
      label: "Mangalore → Coorg",
      pickup: "Mangalore",
      drop: "Coorg (Madikeri)",
    },
    {
      label: "Mangalore → Bangalore",
      pickup: "Mangalore",
      drop: "Bangalore",
    },
    { label: "Mangalore → Goa", pickup: "Mangalore", drop: "Goa" },
  ],
  Local: [
    {
      label: "Hampankatta → Surathkal",
      pickup: "Hampankatta",
      drop: "Surathkal",
    },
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

const VEHICLE_SELECT_OPTIONS = BOOKING_VEHICLE_OPTIONS.slice(0, 6);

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

function formatReadableDate(
  iso: string,
  todayIso: string,
  tomorrowIso: string
): string {
  if (!iso) return "Choose date";
  if (iso === todayIso) return "Today";
  if (iso === tomorrowIso) return "Tomorrow";
  const parts = iso.split("-");
  if (parts.length !== 3) return iso;
  return `${parts[2]}/${parts[1]}`;
}

function getShortVehicleName(value: string): string {
  const idx = value.indexOf(" (");
  return idx > 0 ? value.slice(0, idx) : value;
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
      nextErrors.pickup = "Please enter your pickup location.";
    }
    if (!current.drop.trim() || current.drop.trim().length < 2) {
      nextErrors.drop = "Please enter your drop destination.";
    }
    if (!current.date) {
      nextErrors.date = "Please choose a travel date.";
    }
    if (!current.time) {
      nextErrors.time = "Please choose a pickup time.";
    }
    const paxCount = Number(current.passengers);
    if (
      !current.passengers.trim() ||
      Number.isNaN(paxCount) ||
      !Number.isInteger(paxCount) ||
      paxCount < 1 ||
      paxCount > 49
    ) {
      nextErrors.passengers = "Enter between 1 and 49 passengers.";
    }
    if (!current.vehicle) {
      nextErrors.vehicle = "Please choose a vehicle.";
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
  const shortVehicleName = getShortVehicleName(values.vehicle);
  const inputBaseClass =
    "min-h-[48px] w-full rounded-xl border bg-mist/50 px-4 text-base font-medium text-ink placeholder:font-normal placeholder:text-ink-muted/70 transition-colors focus:border-navy-800 focus:bg-white focus:outline-none";

  return (
    <section
      id="book"
      aria-labelledby="quick-booking-heading"
      className={
        overlapHero
          ? "relative z-20 scroll-mt-20 bg-white pb-8 pt-0 sm:pb-12"
          : "scroll-mt-20 bg-mist py-12 sm:py-16"
      }
    >
      <div
        className={`mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 ${
          overlapHero ? "-mt-10 sm:-mt-12 lg:-mt-16" : ""
        }`}
      >
        <div className="rounded-2xl bg-white p-6 shadow-[var(--shadow-elevated)] sm:p-8 lg:p-10">
          {/* Header + Clean Segmented Trip Type Switcher */}
          <div className="flex flex-col gap-5 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <h2
                id="quick-booking-heading"
                className="font-heading text-2xl font-bold tracking-tight text-navy-950 text-balance sm:text-[26px]"
              >
                {heading}
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted sm:text-base">
                Share your route below and get your fare on WhatsApp — no login
                or advance payment needed.
              </p>
            </div>

            <div
              role="group"
              aria-label="Trip type"
              className="grid shrink-0 grid-cols-4 gap-1 rounded-xl bg-mist p-1 sm:inline-flex sm:items-center"
            >
              {TRIP_TYPE_ITEMS.map((item) => {
                const selected = values.tripType === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => updateField("tripType", item.value)}
                    aria-pressed={selected}
                    className={`relative min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:px-4 sm:text-sm ${
                      selected
                        ? "text-white"
                        : "text-ink-muted hover:text-navy-950"
                    }`}
                  >
                    {selected ? (
                      <m.span
                        layoutId={
                          prefersReduced
                            ? undefined
                            : `trip-pill-${tripTypeGroupId}`
                        }
                        transition={{ duration: 0.18, ease: EASE }}
                        className="absolute inset-0 rounded-lg bg-navy-950"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10 sm:hidden">{item.short}</span>
                    <span className="relative z-10 hidden sm:inline">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Step 1: Pickup & Drop (clean side-by-side inputs with simple swap) */}
            <div>
              <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-end md:gap-3">
                <div className="min-w-0">
                  <label
                    htmlFor="booking-pickup"
                    className="mb-1.5 block text-sm font-semibold text-navy-950"
                  >
                    From
                  </label>
                  <input
                    ref={pickupRef}
                    id="booking-pickup"
                    name="pickup"
                    type="text"
                    autoComplete="off"
                    placeholder="Area, hotel or IXE Airport"
                    value={values.pickup}
                    onChange={(e) => updateField("pickup", e.target.value)}
                    aria-invalid={Boolean(errors.pickup)}
                    aria-describedby={
                      errors.pickup ? "booking-pickup-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.pickup
                        ? "border-red-cta bg-white"
                        : "border-border-subtle"
                    }`}
                  />
                </div>

                <button
                  type="button"
                  onClick={swapLocations}
                  aria-label="Swap pickup and drop locations"
                  className="mx-auto inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-navy-800 transition-colors hover:bg-mist hover:text-navy-950 md:mb-1"
                >
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="min-w-0">
                  <label
                    htmlFor="booking-drop"
                    className="mb-1.5 block text-sm font-semibold text-navy-950"
                  >
                    To
                  </label>
                  <input
                    ref={dropRef}
                    id="booking-drop"
                    name="drop"
                    type="text"
                    autoComplete="off"
                    placeholder="Destination city or landmark"
                    value={values.drop}
                    onChange={(e) => updateField("drop", e.target.value)}
                    aria-invalid={Boolean(errors.drop)}
                    aria-describedby={
                      errors.drop ? "booking-drop-error" : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.drop
                        ? "border-red-cta bg-white"
                        : "border-border-subtle"
                    }`}
                  />
                </div>
              </div>

              {errors.pickup || errors.drop ? (
                <div className="mt-2 flex flex-col gap-1 md:flex-row md:justify-between">
                  <p
                    id="booking-pickup-error"
                    role="alert"
                    className="text-xs font-medium text-red-cta"
                  >
                    {errors.pickup || ""}
                  </p>
                  <p
                    id="booking-drop-error"
                    role="alert"
                    className="text-xs font-medium text-red-cta"
                  >
                    {errors.drop || ""}
                  </p>
                </div>
              ) : null}

              {/* Quiet unboxed quick-fill links */}
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-muted">
                <span>Popular:</span>
                {activePresets.map((preset) => {
                  const isActive =
                    values.pickup === preset.pickup &&
                    values.drop === preset.drop;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => applyQuickRoute(preset)}
                      className={`cursor-pointer whitespace-nowrap underline-offset-4 transition-colors ${
                        isActive
                          ? "font-semibold text-navy-950 underline"
                          : "hover:text-navy-950 hover:underline"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Date, Time, Passengers & Vehicle — one calm aligned row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-3">
                <div className="mb-1.5 flex items-baseline justify-between gap-2">
                  <label
                    htmlFor="booking-date"
                    className="text-sm font-semibold text-navy-950"
                  >
                    Date
                  </label>
                  <span className="flex items-center gap-2 text-xs text-ink-muted">
                    <button
                      type="button"
                      onClick={() =>
                        updateField("date", todayIso || getLocalIsoDate(0))
                      }
                      className={`cursor-pointer underline-offset-2 hover:text-navy-950 hover:underline ${
                        todayIso && values.date === todayIso
                          ? "font-semibold text-navy-950"
                          : ""
                      }`}
                    >
                      Today
                    </button>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField("date", tomorrowIso || getLocalIsoDate(1))
                      }
                      className={`cursor-pointer underline-offset-2 hover:text-navy-950 hover:underline ${
                        tomorrowIso && values.date === tomorrowIso
                          ? "font-semibold text-navy-950"
                          : ""
                      }`}
                    >
                      Tomorrow
                    </button>
                  </span>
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
                  className={`${inputBaseClass} tabular-nums ${
                    errors.date
                      ? "border-red-cta bg-white"
                      : "border-border-subtle"
                  }`}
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

              <div className="min-w-0 lg:col-span-3">
                <label
                  htmlFor="booking-time"
                  className="mb-1.5 block text-sm font-semibold text-navy-950"
                >
                  Pickup time
                </label>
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
                  className={`${inputBaseClass} tabular-nums ${
                    errors.time
                      ? "border-red-cta bg-white"
                      : "border-border-subtle"
                  }`}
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

              <div className="min-w-0 lg:col-span-2">
                <label
                  htmlFor="booking-passengers"
                  className="mb-1.5 block text-sm font-semibold text-navy-950"
                >
                  Passengers
                </label>
                <div
                  className={`flex min-h-[48px] items-center rounded-xl border bg-mist/50 px-1.5 transition-colors focus-within:border-navy-800 focus-within:bg-white ${
                    errors.passengers
                      ? "border-red-cta bg-white"
                      : "border-border-subtle"
                  }`}
                >
                  <button
                    type="button"
                    aria-label="Decrease passengers"
                    disabled={paxNum <= 1}
                    onClick={() => updatePassengers(paxNum - 1)}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-navy-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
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
                    className="w-full min-w-0 bg-transparent text-center text-base font-semibold tabular-nums text-navy-950 focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    aria-label="Increase passengers"
                    disabled={paxNum >= 49}
                    onClick={() => updatePassengers(paxNum + 1)}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-navy-950 transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-35"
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

              <div className="min-w-0 lg:col-span-4">
                <label
                  htmlFor="booking-vehicle"
                  className="mb-1.5 block text-sm font-semibold text-navy-950"
                >
                  Vehicle
                </label>
                <div className="relative">
                  <select
                    id="booking-vehicle"
                    name="vehicle"
                    value={values.vehicle}
                    onChange={(e) => {
                      setVehicleManuallyChosen(true);
                      updateField("vehicle", e.target.value);
                    }}
                    className={`${inputBaseClass} cursor-pointer appearance-none pr-10 ${
                      errors.vehicle
                        ? "border-red-cta bg-white"
                        : "border-border-subtle"
                    }`}
                  >
                    {VEHICLE_SELECT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                    aria-hidden="true"
                  />
                </div>
                {errors.vehicle ? (
                  <p
                    role="alert"
                    className="mt-1 text-xs font-medium text-red-cta"
                  >
                    {errors.vehicle}
                  </p>
                ) : null}
              </div>
            </div>

            {/* Footer Action Bar: Single hairline divider, quiet summary + clear CTA */}
            <div className="flex flex-col gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-muted">
                <span className="font-semibold text-navy-950">
                  {values.tripType}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{shortVehicleName}</span>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">
                  {values.passengers || "1"}{" "}
                  {Number(values.passengers) === 1 ? "person" : "people"}
                </span>
                <span aria-hidden="true"> · </span>
                <span>
                  {formatReadableDate(values.date, todayIso, tomorrowIso)}
                </span>
              </p>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <m.button
                  type="submit"
                  whileTap={prefersReduced ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-6 text-sm font-semibold text-white transition-opacity hover:opacity-95 sm:w-auto sm:text-base"
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  <span>Get Fare on WhatsApp</span>
                </m.button>

                <a
                  href={BUSINESS.telHref}
                  onClick={() =>
                    trackEvent("call_click", {
                      location: "quick_booking_box",
                      label: BUSINESS.phoneDisplay,
                    })
                  }
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 text-sm font-semibold text-navy-950 transition-colors hover:bg-mist sm:w-auto"
                >
                  <Phone
                    strokeWidth={2}
                    className="h-4 w-4 shrink-0 text-red-cta"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {submittedUrl ? (
              <p
                role="status"
                className="text-sm text-ink-muted"
              >
                Your WhatsApp message is ready. If it did not open
                automatically,{" "}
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
        </div>
      </div>
    </section>
  );
}
