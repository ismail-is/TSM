"use client";

import { useId, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowRight,
  Luggage,
  Minus,
  Phone,
  Plus,
  Snowflake,
  UserCheck,
  Users,
} from "lucide-react";
import { BUSINESS, buildWhatsAppUrl } from "@/data/business";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";

const EASE = [0.16, 1, 0.3, 1] as const;

type VehicleId =
  | "sedan"
  | "ertiga"
  | "innova-crysta"
  | "tempo-traveller"
  | "mini-bus"
  | "bus-25"
  | "bus-33"
  | "bus-49";

type CardCategoryId =
  | "sedan"
  | "ertiga"
  | "innova-crysta"
  | "tempo-traveller"
  | "mini-bus"
  | "bus";

interface SeatCoord {
  num: number;
  x: number;
  y: number;
  w: number;
  h: number;
  /** Compact mode trims armrests slightly for 49-seat buses. */
  compact?: boolean;
}

interface VehicleBlueprint {
  id: VehicleId;
  categoryId: CardCategoryId;
  name: string;
  seats: number;
  kind: "sedan" | "mpv" | "van" | "minibus" | "bus";
  note: string;
  luggageHint: string;
  photoSrc: string;
  photoAlt: string;
  photoPos?: string;
  detailHref: string;
  viewBoxW: number;
  viewBoxH: number;
  bodyX: number;
  bodyY: number;
  bodyW: number;
  bodyH: number;
  bodyRx: number;
  cabinX: number;
  cabinY: number;
  cabinW: number;
  cabinH: number;
  cabinRx: number;
  driver: { x: number; y: number; w: number; h: number };
  aisle?: { x1: number; x2: number; y: number };
  luggageBay?: { x: number; y: number; w: number; h: number };
  hasCenterConsole?: boolean;
  hasDoorStep?: boolean;
  seatsLayout: SeatCoord[];
  scrollableOnMobile?: boolean;
}

/** Generates rows of seats facing right (front of vehicle on right edge). */
function buildHorizontalGrid(options: {
  startNum: number;
  rowXs: number[];
  seatYs: number[];
  w: number;
  h: number;
  compact?: boolean;
}): SeatCoord[] {
  const result: SeatCoord[] = [];
  let num = options.startNum;
  for (const x of options.rowXs) {
    for (const y of options.seatYs) {
      result.push({
        num,
        x,
        y,
        w: options.w,
        h: options.h,
        compact: options.compact,
      });
      num += 1;
    }
  }
  return result;
}

function createBusBlueprint(
  id: "bus-25" | "bus-33" | "bus-49",
  seats: 25 | 33 | 49,
  rows2x2: number
): VehicleBlueprint {
  const compact = rows2x2 >= 11;
  const seatW = compact ? 32 : 40;
  const seatH = compact ? 34 : 36;
  const rowGap = compact ? 7 : 10;
  const rearX = 64;
  const rearSeatYs = [42, 82, 122, 162, 202];

  const mainStartX = rearX + seatW + (compact ? 12 : 16);
  const rowXs = Array.from(
    { length: rows2x2 },
    (_, idx) => mainStartX + idx * (seatW + rowGap)
  );
  // 2+2 seating with generous center aisle
  const seatYs = [42, 82, 162, 202];

  const mainSeats: SeatCoord[] = [];
  let num = 1;
  // Number from front (rightmost row) back toward rear bench
  for (const x of [...rowXs].reverse()) {
    for (const y of seatYs) {
      mainSeats.push({ num, x, y, w: seatW, h: seatH, compact });
      num += 1;
    }
  }

  const numberedRear: SeatCoord[] = rearSeatYs.map((y) => ({
    num: num++,
    x: rearX,
    y,
    w: seatW,
    h: seatH,
    compact,
  }));

  const frontPartitionX = mainStartX + rows2x2 * (seatW + rowGap) + (compact ? 8 : 12);
  const driverX = frontPartitionX + 14;
  const cabinRight = driverX + 80;
  const bodyW = cabinRight + 10;
  const viewBoxW = bodyW + 76;

  return {
    id,
    categoryId: "bus",
    name: `${seats}-seat Bus`,
    seats,
    kind: "bus",
    note: "Full-size AC coach for wedding parties, college tours and large events.",
    luggageHint: "Under-belly luggage hold",
    photoSrc: "/images/cars/24.jpeg",
    photoAlt: "TSM Travels full-size coach bus in Mangalore",
    photoPos: "object-[center_62%]",
    detailHref: "/mini-bus-hire-mangalore",
    viewBoxW,
    viewBoxH: 280,
    bodyX: 38,
    bodyY: 22,
    bodyW,
    bodyH: 236,
    bodyRx: 34,
    cabinX: 54,
    cabinY: 32,
    cabinW: cabinRight - 54,
    cabinH: 216,
    cabinRx: 20,
    driver: { x: driverX, y: 178, w: 38, h: 46 },
    aisle: { x1: rearX + seatW + 10, x2: frontPartitionX - 6, y: 140 },
    hasDoorStep: true,
    seatsLayout: [...mainSeats, ...numberedRear],
    scrollableOnMobile: true,
  };
}

const SEDAN_BLUEPRINT: VehicleBlueprint = {
  id: "sedan",
  categoryId: "sedan",
  name: "Sedan",
  seats: 4,
  kind: "sedan",
  note: "Clean choice for airport drops, solo or couple travel and city errands.",
  luggageHint: "Standard rear boot",
  photoSrc: "/images/cars/10.jpeg",
  photoAlt: "TSM Travels KA-19 white Sedan taxi in Mangalore",
  photoPos: "object-center",
  detailHref: "/fleet",
  viewBoxW: 640,
  viewBoxH: 280,
  bodyX: 44,
  bodyY: 34,
  bodyW: 552,
  bodyH: 212,
  bodyRx: 66,
  cabinX: 168,
  cabinY: 48,
  cabinW: 292,
  cabinH: 184,
  cabinRx: 24,
  luggageBay: { x: 76, y: 66, w: 80, h: 148 },
  driver: { x: 342, y: 156, w: 58, h: 56 },
  hasCenterConsole: true,
  seatsLayout: [
    // Front co-driver
    { num: 1, x: 342, y: 68, w: 58, h: 56 },
    // Sculpted rear bench (3 seats)
    { num: 2, x: 198, y: 62, w: 58, h: 48 },
    { num: 3, x: 198, y: 116, w: 58, h: 48 },
    { num: 4, x: 198, y: 170, w: 58, h: 48 },
  ],
};

const ERTIGA_BLUEPRINT: VehicleBlueprint = {
  id: "ertiga",
  categoryId: "ertiga",
  name: "Ertiga",
  seats: 6,
  kind: "mpv",
  note: "Family MPV with foldable rear row for airport bags, Udupi and temple trips.",
  luggageHint: "Rear bag space",
  photoSrc: "/images/cars/16.jpeg",
  photoAlt: "TSM Travels KA-19 white Ertiga MPV in Mangalore",
  photoPos: "object-center",
  detailHref: "/fleet",
  viewBoxW: 660,
  viewBoxH: 280,
  bodyX: 40,
  bodyY: 28,
  bodyW: 580,
  bodyH: 224,
  bodyRx: 56,
  cabinX: 130,
  cabinY: 42,
  cabinW: 368,
  cabinH: 196,
  cabinRx: 22,
  luggageBay: { x: 66, y: 58, w: 54, h: 164 },
  driver: { x: 378, y: 160, w: 56, h: 56 },
  hasCenterConsole: true,
  seatsLayout: [
    // Front co-driver
    { num: 1, x: 378, y: 64, w: 56, h: 56 },
    // Middle row (2 spacious)
    { num: 2, x: 266, y: 66, w: 56, h: 58 },
    { num: 3, x: 266, y: 156, w: 56, h: 58 },
    // Rear row (3)
    { num: 4, x: 154, y: 58, w: 54, h: 50 },
    { num: 5, x: 154, y: 115, w: 54, h: 50 },
    { num: 6, x: 154, y: 172, w: 54, h: 50 },
  ],
};

const INNOVA_BLUEPRINT: VehicleBlueprint = {
  id: "innova-crysta",
  categoryId: "innova-crysta",
  name: "Innova Crysta",
  seats: 7,
  kind: "mpv",
  note: "Highway favourite for Coorg, Mysore, Bangalore and Goa family drives.",
  luggageHint: "Rear luggage space",
  photoSrc: "/images/cars/15.jpeg",
  photoAlt: "TSM Travels KA 19 AG 1899 Innova Crysta in Mangalore",
  photoPos: "object-center",
  detailHref: "/innova-cab-mangalore",
  viewBoxW: 680,
  viewBoxH: 280,
  bodyX: 38,
  bodyY: 24,
  bodyW: 604,
  bodyH: 232,
  bodyRx: 50,
  cabinX: 132,
  cabinY: 38,
  cabinW: 392,
  cabinH: 204,
  cabinRx: 22,
  luggageBay: { x: 64, y: 54, w: 58, h: 172 },
  driver: { x: 400, y: 162, w: 56, h: 58 },
  hasCenterConsole: true,
  seatsLayout: [
    // Front co-driver
    { num: 1, x: 400, y: 60, w: 56, h: 58 },
    // Middle row (3)
    { num: 2, x: 278, y: 54, w: 56, h: 52 },
    { num: 3, x: 278, y: 114, w: 56, h: 52 },
    { num: 4, x: 278, y: 174, w: 56, h: 52 },
    // Rear row (3)
    { num: 5, x: 158, y: 54, w: 56, h: 52 },
    { num: 6, x: 158, y: 114, w: 56, h: 52 },
    { num: 7, x: 158, y: 174, w: 56, h: 52 },
  ],
};

const TEMPO_BLUEPRINT: VehicleBlueprint = {
  id: "tempo-traveller",
  categoryId: "tempo-traveller",
  name: "Tempo Traveller",
  seats: 12,
  kind: "van",
  note: "High-roof pushback seating for family pilgrimages, Coorg and Bekal tours.",
  luggageHint: "Rear bag space",
  photoSrc: "/images/cars/26.jpeg",
  photoAlt: "TSM Travels 12-seat Tempo Traveller for group tours",
  photoPos: "object-[center_64%]",
  detailHref: "/tempo-traveller-mangalore",
  viewBoxW: 690,
  viewBoxH: 280,
  bodyX: 38,
  bodyY: 22,
  bodyW: 614,
  bodyH: 236,
  bodyRx: 40,
  cabinX: 126,
  cabinY: 34,
  cabinW: 454,
  cabinH: 212,
  cabinRx: 20,
  luggageBay: { x: 60, y: 46, w: 58, h: 188 },
  driver: { x: 462, y: 174, w: 48, h: 52 },
  aisle: { x1: 136, x2: 444, y: 158 },
  hasDoorStep: true,
  seatsLayout: [
    // Authentic 2+1 layout: 4 rows of (2 left + aisle + 1 right) = 12 passenger seats
    ...buildHorizontalGrid({
      startNum: 1,
      rowXs: [374, 298, 222, 146],
      seatYs: [44, 94, 184],
      w: 50,
      h: 44,
    }),
  ],
};

const MINI_BUS_BLUEPRINT: VehicleBlueprint = {
  id: "mini-bus",
  categoryId: "mini-bus",
  name: "Mini Bus",
  seats: 22,
  kind: "minibus",
  note: "Comfortable shuttle for wedding guests, office outings and pilgrimages.",
  luggageHint: "Rear & overhead rack",
  photoSrc: "/images/cars/27.jpeg",
  photoAlt: "TSM Travels 22-seat Mini Bus in Mangalore",
  photoPos: "object-[center_66%]",
  detailHref: "/mini-bus-hire-mangalore",
  viewBoxW: 720,
  viewBoxH: 280,
  bodyX: 38,
  bodyY: 22,
  bodyW: 644,
  bodyH: 236,
  bodyRx: 34,
  cabinX: 54,
  cabinY: 32,
  cabinW: 562,
  cabinH: 216,
  cabinRx: 20,
  driver: { x: 526, y: 176, w: 44, h: 50 },
  aisle: { x1: 124, x2: 502, y: 140 },
  hasDoorStep: true,
  seatsLayout: [
    // Front left pair opposite entry door (2 seats)
    { num: 1, x: 444, y: 42, w: 46, h: 38 },
    { num: 2, x: 444, y: 86, w: 46, h: 38 },
    // 4 full rows of 2+2 (16 seats)
    ...buildHorizontalGrid({
      startNum: 3,
      rowXs: [372, 300, 228, 156],
      seatYs: [42, 86, 156, 200],
      w: 46,
      h: 38,
    }),
    // Rear bench of 4 (4 seats) = 2 + 16 + 4 = 22 seats total
    { num: 19, x: 66, y: 44, w: 46, h: 38 },
    { num: 20, x: 66, y: 92, w: 46, h: 38 },
    { num: 21, x: 66, y: 148, w: 46, h: 38 },
    { num: 22, x: 66, y: 196, w: 46, h: 38 },
  ],
  scrollableOnMobile: true,
};

const BUS_25_BLUEPRINT = createBusBlueprint("bus-25", 25, 5);
const BUS_33_BLUEPRINT = createBusBlueprint("bus-33", 33, 7);
const BUS_49_BLUEPRINT = createBusBlueprint("bus-49", 49, 11);

const ALL_BLUEPRINTS: Record<VehicleId, VehicleBlueprint> = {
  sedan: SEDAN_BLUEPRINT,
  ertiga: ERTIGA_BLUEPRINT,
  "innova-crysta": INNOVA_BLUEPRINT,
  "tempo-traveller": TEMPO_BLUEPRINT,
  "mini-bus": MINI_BUS_BLUEPRINT,
  "bus-25": BUS_25_BLUEPRINT,
  "bus-33": BUS_33_BLUEPRINT,
  "bus-49": BUS_49_BLUEPRINT,
};

const SELECTOR_CARDS: {
  id: CardCategoryId;
  title: string;
  subtitle: string;
  photoSrc: string;
  defaultVehicleId: VehicleId;
}[] = [
  {
    id: "sedan",
    title: "Sedan",
    subtitle: "4 seats + driver",
    photoSrc: "/images/cars/10.jpeg",
    defaultVehicleId: "sedan",
  },
  {
    id: "ertiga",
    title: "Ertiga",
    subtitle: "6 seats + driver",
    photoSrc: "/images/cars/16.jpeg",
    defaultVehicleId: "ertiga",
  },
  {
    id: "innova-crysta",
    title: "Innova Crysta",
    subtitle: "7 seats + driver",
    photoSrc: "/images/cars/15.jpeg",
    defaultVehicleId: "innova-crysta",
  },
  {
    id: "tempo-traveller",
    title: "Tempo Traveller",
    subtitle: "12 seats + driver",
    photoSrc: "/images/cars/26.jpeg",
    defaultVehicleId: "tempo-traveller",
  },
  {
    id: "mini-bus",
    title: "Mini Bus",
    subtitle: "22 seats + driver",
    photoSrc: "/images/cars/27.jpeg",
    defaultVehicleId: "mini-bus",
  },
  {
    id: "bus",
    title: "Bus",
    subtitle: "25, 33 & 49 seats",
    photoSrc: "/images/cars/24.jpeg",
    defaultVehicleId: "bus-33",
  },
];

const QUICK_GROUP_PRESETS = [
  { label: "Couple", count: 2 },
  { label: "Family", count: 5 },
  { label: "Group", count: 12 },
  { label: "Wedding", count: 25 },
] as const;

function getBestFitVehicleId(passengers: number): VehicleId {
  if (passengers <= 4) return "sedan";
  if (passengers <= 6) return "ertiga";
  if (passengers <= 7) return "innova-crysta";
  if (passengers <= 12) return "tempo-traveller";
  if (passengers <= 22) return "mini-bus";
  if (passengers <= 25) return "bus-25";
  if (passengers <= 33) return "bus-33";
  return "bus-49";
}

function RealisticVehicleCutaway({
  blueprint,
  passengers,
  reducedMotion,
  onSelectSeat,
}: {
  blueprint: VehicleBlueprint;
  passengers: number;
  reducedMotion: boolean;
  onSelectSeat: (seatNum: number) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const occupiedCount = Math.min(passengers, blueprint.seats);
  const {
    bodyX,
    bodyY,
    bodyW,
    bodyH,
    bodyRx,
    cabinX,
    cabinY,
    cabinW,
    cabinH,
    cabinRx,
    viewBoxW,
    viewBoxH,
  } = blueprint;
  const isCar = blueprint.kind === "sedan" || blueprint.kind === "mpv";
  const rightEdge = bodyX + bodyW;
  const midY = bodyY + bodyH / 2;

  const steeringR = isCar ? 9 : 7.5;
  const steeringCx = blueprint.driver.x + blueprint.driver.w + (isCar ? 15 : 12);
  const steeringCy = blueprint.driver.y + blueprint.driver.h / 2;
  const dashX = steeringCx + steeringR + 5;
  const windshieldStart = dashX + (isCar ? 14 : 9);
  const windshieldWidth = isCar ? 38 : 26;

  // Authentic wheel positions along top & bottom edges
  const wheelXs = isCar
    ? [bodyX + 106, rightEdge - 134]
    : [bodyX + 114, rightEdge - 148];

  return (
    <svg
      viewBox={`0 0 ${viewBoxW} ${viewBoxH}`}
      role="group"
      aria-label={`${blueprint.name} top-down cutaway showing ${occupiedCount} occupied seats and ${
        blueprint.seats - occupiedCount
      } free seats plus driver`}
      className="h-auto w-full select-none"
    >
      <defs>
        {/* 3D pearl-white metallic automotive paint */}
        <linearGradient id={`${uid}-paint`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DDE4EF" />
          <stop offset="10%" stopColor="#FFFFFF" />
          <stop offset="28%" stopColor="#F5F8FC" />
          <stop offset="50%" stopColor="#EBF0F7" />
          <stop offset="76%" stopColor="#FFFFFF" />
          <stop offset="92%" stopColor="#CFD8E6" />
          <stop offset="100%" stopColor="#A9B5C9" />
        </linearGradient>

        {/* Glossy front-to-rear specular sheen */}
        <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="88%" stopColor="#FFFFFF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.3" />
        </linearGradient>

        {/* Dark charcoal cabin carpet */}
        <radialGradient id={`${uid}-carpet`} cx="55%" cy="50%" r="65%">
          <stop offset="0%" stopColor="#2A3447" />
          <stop offset="65%" stopColor="#1B2333" />
          <stop offset="100%" stopColor="#111722" />
        </radialGradient>

        {/* Tinted glossy windshield glass */}
        <linearGradient id={`${uid}-glass`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E2A5C" />
          <stop offset="32%" stopColor="#27539E" />
          <stop offset="48%" stopColor="#0D1E3D" />
          <stop offset="82%" stopColor="#071226" />
          <stop offset="100%" stopColor="#1B3D78" />
        </linearGradient>

        {/* Booked TSM crimson leather cushion */}
        <linearGradient id={`${uid}-seat-red`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#9E0A0E" />
          <stop offset="22%" stopColor="#D60D12" />
          <stop offset="78%" stopColor="#E62228" />
          <stop offset="100%" stopColor="#B80D12" />
        </linearGradient>

        {/* Available charcoal slate leather cushion */}
        <linearGradient id={`${uid}-seat-free`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#283142" />
          <stop offset="22%" stopColor="#3B475C" />
          <stop offset="82%" stopColor="#46536B" />
          <stop offset="100%" stopColor="#2D374A" />
        </linearGradient>

        {/* Driver royal navy leather seat */}
        <linearGradient id={`${uid}-seat-driver`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#021138" />
          <stop offset="28%" stopColor="#062974" />
          <stop offset="85%" stopColor="#0B3B9E" />
          <stop offset="100%" stopColor="#031645" />
        </linearGradient>

        {/* Realistic headlight glow */}
        <radialGradient id={`${uid}-beam`} cx="0%" cy="50%" r="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#DCEBFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#DCEBFF" stopOpacity="0" />
        </radialGradient>

        {/* Soft ambient occlusion ground shadow */}
        <filter id={`${uid}-shadow`} x="-10%" y="-25%" width="120%" height="150%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Dual-layer studio cast shadow */}
      <rect
        x={bodyX + 6}
        y={bodyY + 14}
        width={bodyW - 4}
        height={bodyH - 2}
        rx={bodyRx}
        fill="rgba(1,11,47,0.22)"
        filter={`url(#${uid}-shadow)`}
      />
      <rect
        x={bodyX + 10}
        y={bodyY + 6}
        width={bodyW - 14}
        height={bodyH - 2}
        rx={bodyRx}
        fill="rgba(1,11,47,0.14)"
      />

      {/* Rubber tires peeking subtly under wheel arches */}
      {wheelXs.map((wx) => (
        <g key={wx}>
          <rect x={wx} y={bodyY - 5} width={52} height={11} rx={4} fill="#111827" />
          <rect
            x={wx}
            y={bodyY + bodyH - 6}
            width={52}
            height={11}
            rx={4}
            fill="#111827"
          />
        </g>
      ))}

      {/* Realistic sculpted headlights soft glow */}
      <path
        d={`M ${rightEdge - 4} ${bodyY + 34} L ${rightEdge + 34} ${bodyY + 18} L ${rightEdge + 34} ${bodyY + 72} L ${rightEdge - 4} ${bodyY + 62} Z`}
        fill={`url(#${uid}-beam)`}
      />
      <path
        d={`M ${rightEdge - 4} ${bodyY + bodyH - 62} L ${rightEdge + 34} ${bodyY + bodyH - 72} L ${rightEdge + 34} ${bodyY + bodyH - 18} L ${rightEdge - 4} ${bodyY + bodyH - 34} Z`}
        fill={`url(#${uid}-beam)`}
      />

      {/* Side wing mirrors (aerodynamic tapered caps with dark mounting stalks) */}
      <g>
        {/* Top mirror */}
        <path
          d={`M ${windshieldStart + (isCar ? 10 : 6)} ${bodyY + 1} L ${
            windshieldStart + (isCar ? 6 : 3)
          } ${bodyY - 12} Q ${windshieldStart + (isCar ? 14 : 9)} ${
            bodyY - 14
          } ${windshieldStart + (isCar ? 24 : 18)} ${bodyY - 10} Q ${
            windshieldStart + (isCar ? 22 : 17)
          } ${bodyY - 3} ${windshieldStart + (isCar ? 16 : 11)} ${bodyY + 1} Z`}
          fill="#F8FAFC"
          stroke="#7A89A1"
          strokeWidth="1.2"
        />
        {/* Bottom mirror */}
        <path
          d={`M ${windshieldStart + (isCar ? 10 : 6)} ${bodyY + bodyH - 1} L ${
            windshieldStart + (isCar ? 6 : 3)
          } ${bodyY + bodyH + 12} Q ${windshieldStart + (isCar ? 14 : 9)} ${
            bodyY + bodyH + 14
          } ${windshieldStart + (isCar ? 24 : 18)} ${bodyY + bodyH + 10} Q ${
            windshieldStart + (isCar ? 22 : 17)
          } ${bodyY + bodyH + 3} ${windshieldStart + (isCar ? 16 : 11)} ${
            bodyY + bodyH - 1
          } Z`}
          fill="#F8FAFC"
          stroke="#7A89A1"
          strokeWidth="1.2"
        />
      </g>

      {/* Main sculpted metallic pearl-white vehicle body */}
      <rect
        x={bodyX}
        y={bodyY}
        width={bodyW}
        height={bodyH}
        rx={bodyRx}
        fill={`url(#${uid}-paint)`}
        stroke="#7D8CA3"
        strokeWidth="1.75"
      />
      <rect
        x={bodyX + 1}
        y={bodyY + 1}
        width={bodyW - 2}
        height={bodyH - 2}
        rx={bodyRx - 1}
        fill={`url(#${uid}-sheen)`}
      />

      {/* Chrome side window trim outline / body character creases */}
      <path
        d={`M ${bodyX + 42} ${bodyY + 8} L ${rightEdge - 48} ${bodyY + 8}`}
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d={`M ${bodyX + 42} ${bodyY + bodyH - 8} L ${rightEdge - 48} ${bodyY + bodyH - 8}`}
        stroke="rgba(100,116,139,0.35)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Front hood power-dome creases for cars / grille detail */}
      {isCar ? (
        <g opacity="0.65">
          <path
            d={`M ${windshieldStart + windshieldWidth + 6} ${bodyY + 38} C ${
              rightEdge - 42
            } ${bodyY + 42}, ${rightEdge - 22} ${bodyY + 52}, ${rightEdge - 14} ${
              bodyY + 62
            }`}
            fill="none"
            stroke="#B6C2D4"
            strokeWidth="1.5"
          />
          <path
            d={`M ${windshieldStart + windshieldWidth + 6} ${
              bodyY + bodyH - 38
            } C ${rightEdge - 42} ${bodyY + bodyH - 42}, ${rightEdge - 22} ${
              bodyY + bodyH - 52
            }, ${rightEdge - 14} ${bodyY + bodyH - 62}`}
            fill="none"
            stroke="#B6C2D4"
            strokeWidth="1.5"
          />
        </g>
      ) : (
        <rect
          x={rightEdge - 8}
          y={midY - 38}
          width={4}
          height={76}
          rx={2}
          fill="#1E293B"
          opacity="0.55"
        />
      )}

      {/* LED Headlight Lenses (front-right) */}
      <rect
        x={rightEdge - 13}
        y={bodyY + (isCar ? 34 : 26)}
        width={9}
        height={28}
        rx={4}
        fill="#F8FAFC"
        stroke="#64748B"
        strokeWidth="1.1"
      />
      <rect
        x={rightEdge - 11}
        y={bodyY + (isCar ? 40 : 32)}
        width={4}
        height={16}
        rx={2}
        fill="#BFDBFE"
      />
      <rect
        x={rightEdge - 13}
        y={bodyY + bodyH - (isCar ? 62 : 54)}
        width={9}
        height={28}
        rx={4}
        fill="#F8FAFC"
        stroke="#64748B"
        strokeWidth="1.1"
      />
      <rect
        x={rightEdge - 11}
        y={bodyY + bodyH - (isCar ? 56 : 48)}
        width={4}
        height={16}
        rx={2}
        fill="#BFDBFE"
      />

      {/* Wraparound Ruby LED Taillights (rear-left) */}
      <rect
        x={bodyX + 2}
        y={bodyY + (isCar ? 34 : 26)}
        width={8}
        height={30}
        rx={3.5}
        fill="#B91C1C"
        stroke="#7F1D1D"
        strokeWidth="0.9"
      />
      <rect
        x={bodyX + 4}
        y={bodyY + (isCar ? 40 : 32)}
        width={3}
        height={18}
        rx={1.5}
        fill="#FF4B50"
      />
      <rect
        x={bodyX + 2}
        y={bodyY + bodyH - (isCar ? 64 : 56)}
        width={8}
        height={30}
        rx={3.5}
        fill="#B91C1C"
        stroke="#7F1D1D"
        strokeWidth="0.9"
      />
      <rect
        x={bodyX + 4}
        y={bodyY + bodyH - (isCar ? 58 : 50)}
        width={3}
        height={18}
        rx={1.5}
        fill="#FF4B50"
      />
      {/* High-mount rear brake light */}
      <rect
        x={bodyX + 3}
        y={midY - 14}
        width={3.5}
        height={28}
        rx={1.75}
        fill="#F80203"
      />

      {/* Rear luggage boot compartment with subtle suitcase silhouettes */}
      {blueprint.luggageBay ? (
        <g>
          <rect
            x={blueprint.luggageBay.x}
            y={blueprint.luggageBay.y}
            width={blueprint.luggageBay.w}
            height={blueprint.luggageBay.h}
            rx={12}
            fill="#1D2636"
            stroke="#334155"
            strokeWidth="1.75"
          />
          {/* Subtle top-down suitcase outlines */}
          <rect
            x={blueprint.luggageBay.x + 10}
            y={blueprint.luggageBay.y + 12}
            width={blueprint.luggageBay.w - 20}
            height={Math.max(28, (blueprint.luggageBay.h - 34) * 0.56)}
            rx={6}
            fill="#273348"
            stroke="#475569"
            strokeWidth="1"
          />
          <rect
            x={blueprint.luggageBay.x + 14}
            y={blueprint.luggageBay.y + 12 + Math.max(28, (blueprint.luggageBay.h - 34) * 0.56) + 8}
            width={blueprint.luggageBay.w - 28}
            height={Math.max(20, (blueprint.luggageBay.h - 34) * 0.42)}
            rx={5}
            fill="#222D40"
            stroke="#3B475C"
            strokeWidth="1"
          />
          {/* Suitcase grip handles */}
          <rect
            x={blueprint.luggageBay.x + blueprint.luggageBay.w / 2 - 2}
            y={blueprint.luggageBay.y + 24}
            width={4}
            height={16}
            rx={2}
            fill="#475569"
          />
          <text
            x={blueprint.luggageBay.x + blueprint.luggageBay.w / 2}
            y={blueprint.luggageBay.y + blueprint.luggageBay.h - 14}
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="700"
            letterSpacing="0.14em"
            fill="rgba(255,255,255,0.48)"
            style={{ fontFamily: "var(--font-ibm-plex-sans), sans-serif" }}
          >
            BOOT
          </text>
        </g>
      ) : null}

      {/* Rear tinted glass strip (only curves outside when rear trunk space exists) */}
      {blueprint.luggageBay ? (
        <path
          d={`M ${cabinX - 18} ${cabinY + 14} Q ${cabinX - 28} ${midY} ${
            cabinX - 18
          } ${cabinY + cabinH - 14} L ${cabinX - 6} ${cabinY + cabinH - 12} Q ${
            cabinX - 14
          } ${midY} ${cabinX - 6} ${cabinY + 12} Z`}
          fill={`url(#${uid}-glass)`}
        />
      ) : (
        <rect
          x={bodyX + 10}
          y={cabinY + 26}
          width={5}
          height={cabinH - 52}
          rx={2.5}
          fill={`url(#${uid}-glass)`}
        />
      )}

      {/* Beveled black rubber roof-cutaway seal */}
      <rect
        x={cabinX - 4}
        y={cabinY - 4}
        width={cabinW + 8}
        height={cabinH + 8}
        rx={cabinRx + 3}
        fill="#0B1120"
      />

      {/* Deep charcoal textured interior cabin floor */}
      <rect
        x={cabinX}
        y={cabinY}
        width={cabinW}
        height={cabinH}
        rx={cabinRx}
        fill={`url(#${uid}-carpet)`}
      />

      {/* Entry door stepwell marker on Tempo / Mini Bus / Bus */}
      {blueprint.hasDoorStep ? (
        <g>
          <rect
            x={blueprint.driver.x - 16}
            y={cabinY + 1}
            width={58}
            height={14}
            rx={3}
            fill="#1E293B"
            stroke="#475569"
            strokeWidth="1"
          />
          <line
            x1={blueprint.driver.x - 10}
            y1={cabinY + 6}
            x2={blueprint.driver.x + 36}
            y2={cabinY + 6}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <text
            x={blueprint.driver.x + 13}
            y={cabinY + 12.5}
            textAnchor="middle"
            fontSize="6.5"
            fontWeight="700"
            letterSpacing="0.08em"
            fill="rgba(255,255,255,0.6)"
            style={{ fontFamily: "var(--font-ibm-plex-sans), sans-serif" }}
          >
            DOOR
          </text>
        </g>
      ) : null}

      {/* Center aisle runner mat for Tempo / Mini Bus / Bus */}
      {blueprint.aisle ? (
        <g>
          <rect
            x={blueprint.aisle.x1 - 4}
            y={blueprint.aisle.y - 10}
            width={blueprint.aisle.x2 - blueprint.aisle.x1 + 8}
            height={20}
            rx={6}
            fill="rgba(255,255,255,0.04)"
          />
          <line
            x1={blueprint.aisle.x1}
            y1={blueprint.aisle.y}
            x2={blueprint.aisle.x2}
            y2={blueprint.aisle.y}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.25"
            strokeDasharray="6 6"
          />
          <text
            x={(blueprint.aisle.x1 + blueprint.aisle.x2) / 2}
            y={blueprint.aisle.y + 3}
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="600"
            letterSpacing="0.16em"
            fill="rgba(255,255,255,0.42)"
            style={{ fontFamily: "var(--font-ibm-plex-sans), sans-serif" }}
          >
            AISLE
          </text>
        </g>
      ) : null}

      {/* Sculpted charcoal dashboard + center console + infotainment screen */}
      <rect
        x={dashX}
        y={cabinY + 4}
        width={isCar ? 28 : 22}
        height={cabinH - 8}
        rx={8}
        fill="#0F172A"
        stroke="#334155"
        strokeWidth="1"
      />
      {/* Dashboard highlight bar */}
      <line
        x1={dashX + 4}
        y1={cabinY + 18}
        x2={dashX + 4}
        y2={cabinY + cabinH - 18}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
      />
      {/* Glowing blue infotainment display */}
      <rect
        x={dashX + 3}
        y={midY - 17}
        width={6}
        height={34}
        rx={2.5}
        fill="#0EA5E9"
        opacity="0.72"
      />

      {/* Detailed center console with armrest & twin cupholders (cars/MPVs) */}
      {blueprint.hasCenterConsole ? (
        <g>
          <rect
            x={blueprint.driver.x - 10}
            y={midY - 14}
            width={dashX - (blueprint.driver.x - 10) + 4}
            height={28}
            rx={8}
            fill="#141C2B"
            stroke="#334155"
            strokeWidth="1.25"
          />
          {/* Padded armrest */}
          <rect
            x={blueprint.driver.x - 4}
            y={midY - 10}
            width={34}
            height={20}
            rx={6}
            fill="#1E293B"
          />
          {/* Cupholders */}
          <circle
            cx={blueprint.driver.x + 42}
            cy={midY - 5}
            r={3.5}
            fill="#0B1120"
            stroke="#475569"
            strokeWidth="1"
          />
          <circle
            cx={blueprint.driver.x + 42}
            cy={midY + 5}
            r={3.5}
            fill="#0B1120"
            stroke="#475569"
            strokeWidth="1"
          />
          {/* Gear shifter knob */}
          <circle
            cx={blueprint.driver.x + 56}
            cy={midY}
            r={4.5}
            fill="#CBD5E1"
            stroke="#0F172A"
            strokeWidth="1.2"
          />
        </g>
      ) : null}

      {/* Glossy Curved Tinted Front Windshield */}
      <path
        d={`M ${windshieldStart} ${cabinY + 6} Q ${
          windshieldStart + windshieldWidth * 0.55
        } ${midY} ${windshieldStart} ${cabinY + cabinH - 6} L ${
          windshieldStart + windshieldWidth * 0.55
        } ${cabinY + cabinH - 12} Q ${windshieldStart + windshieldWidth} ${midY} ${
          windshieldStart + windshieldWidth * 0.55
        } ${cabinY + 12} Z`}
        fill={`url(#${uid}-glass)`}
        stroke="#0F172A"
        strokeWidth="1.5"
      />
      {/* Crisp diagonal glass reflection glint */}
      <path
        d={`M ${windshieldStart + 6} ${cabinY + 26} L ${
          windshieldStart + windshieldWidth * 0.45
        } ${cabinY + 46}`}
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d={`M ${windshieldStart + 8} ${cabinY + 42} L ${
          windshieldStart + windshieldWidth * 0.42
        } ${cabinY + 56}`}
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Realistic 3-Spoke Steering Wheel */}
      <g>
        <circle
          cx={steeringCx}
          cy={steeringCy}
          r={steeringR}
          fill="#0B1120"
          stroke="#475569"
          strokeWidth="2.6"
        />
        <circle
          cx={steeringCx}
          cy={steeringCy}
          r={steeringR - 2.6}
          fill="none"
          stroke="rgba(255,255,255,0.15)"
          strokeWidth="0.9"
        />
        <line
          x1={steeringCx}
          y1={steeringCy - steeringR + 2}
          x2={steeringCx}
          y2={steeringCy + steeringR - 2}
          stroke="#64748B"
          strokeWidth="1.6"
        />
        <line
          x1={steeringCx - steeringR + 2}
          y1={steeringCy}
          x2={steeringCx}
          y2={steeringCy}
          stroke="#64748B"
          strokeWidth="1.6"
        />
        <circle cx={steeringCx} cy={steeringCy} r={2.8} fill="#94A3B8" />
      </g>

      {/* Sculpted Royal-Navy Driver Captain Seat (D) */}
      <g>
        <rect
          x={blueprint.driver.x + 2}
          y={blueprint.driver.y + 3}
          width={blueprint.driver.w}
          height={blueprint.driver.h}
          rx={10}
          fill="rgba(0,0,0,0.45)"
        />
        <rect
          x={blueprint.driver.x}
          y={blueprint.driver.y}
          width={blueprint.driver.w}
          height={blueprint.driver.h}
          rx={10}
          fill={`url(#${uid}-seat-driver)`}
          stroke="#1D4ED8"
          strokeWidth="1.25"
        />
        {/* Side bolster pads */}
        <rect
          x={blueprint.driver.x + 6}
          y={blueprint.driver.y + 2}
          width={blueprint.driver.w - 10}
          height={5}
          rx={2.5}
          fill="rgba(255,255,255,0.14)"
        />
        <rect
          x={blueprint.driver.x + 6}
          y={blueprint.driver.y + blueprint.driver.h - 7}
          width={blueprint.driver.w - 10}
          height={5}
          rx={2.5}
          fill="rgba(0,0,0,0.28)"
        />
        {/* Contoured headrest cushion on left */}
        <rect
          x={blueprint.driver.x - 1}
          y={blueprint.driver.y + 10}
          width={8}
          height={blueprint.driver.h - 20}
          rx={4}
          fill="#0F172A"
          stroke="#60A5FA"
          strokeWidth="0.9"
        />
        <text
          x={blueprint.driver.x + blueprint.driver.w / 2 + 3}
          y={blueprint.driver.y + blueprint.driver.h / 2 + 5}
          textAnchor="middle"
          fontSize={isCar ? 15 : 13}
          fontWeight="700"
          fill="#FFFFFF"
          style={{ fontFamily: "var(--font-heading), sans-serif" }}
        >
          D
        </text>
      </g>

      {/* Interactive Sculpted Leather Passenger Seats (1..N) */}
      {blueprint.seatsLayout.map((seat) => {
        const isBooked = seat.num <= occupiedCount;
        const cx = seat.x + seat.w / 2 + 2;
        const cy = seat.y + seat.h / 2;
        const rx = seat.compact ? 6 : 9;

        return (
          <g
            key={seat.num}
            role="button"
            tabIndex={0}
            aria-label={`Set ${seat.num} ${seat.num === 1 ? "passenger" : "passengers"}`}
            onClick={() => onSelectSeat(seat.num)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectSeat(seat.num);
              }
            }}
            className="cursor-pointer focus:outline-none"
            style={{
              transformOrigin: `${cx}px ${cy}px`,
              transform: isBooked || reducedMotion ? "scale(1)" : "scale(0.96)",
              transition: reducedMotion
                ? "none"
                : "transform 180ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {/* Seat ambient shadow on carpet */}
            <rect
              x={seat.x + 1.5}
              y={seat.y + 3}
              width={seat.w}
              height={seat.h}
              rx={rx}
              fill="rgba(0,0,0,0.45)"
            />

            {/* Main sculpted cushion */}
            <rect
              x={seat.x}
              y={seat.y}
              width={seat.w}
              height={seat.h}
              rx={rx}
              fill={isBooked ? `url(#${uid}-seat-red)` : `url(#${uid}-seat-free)`}
              stroke={isBooked ? "#FF6B70" : "#56647B"}
              strokeWidth={isBooked ? "1.35" : "1"}
            />

            {/* Side thigh bolsters */}
            {!seat.compact ? (
              <>
                <rect
                  x={seat.x + 6}
                  y={seat.y + 2}
                  width={seat.w - 10}
                  height={4.5}
                  rx={2.2}
                  fill={isBooked ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.1)"}
                />
                <rect
                  x={seat.x + 6}
                  y={seat.y + seat.h - 6.5}
                  width={seat.w - 10}
                  height={4.5}
                  rx={2.2}
                  fill="rgba(0,0,0,0.22)"
                />
              </>
            ) : null}

            {/* Stitched headrest pillow */}
            <rect
              x={seat.x - 1}
              y={seat.y + (seat.compact ? 7 : 9)}
              width={seat.compact ? 6 : 7.5}
              height={seat.h - (seat.compact ? 14 : 18)}
              rx={3.5}
              fill={isBooked ? "#7F070A" : "#1E2636"}
              stroke={isBooked ? "rgba(255,255,255,0.3)" : "rgba(255,255,255,0.14)"}
              strokeWidth="0.8"
            />

            {/* Number badge */}
            <text
              x={cx + 1}
              y={cy + 4.5}
              textAnchor="middle"
              fontSize={seat.compact ? 10 : seat.w <= 46 ? 11.5 : 13.5}
              fontWeight="700"
              fill={isBooked ? "#FFFFFF" : "#CBD5E1"}
              style={{ fontFamily: "var(--font-heading), sans-serif" }}
            >
              {seat.num}
            </text>
          </g>
        );
      })}

      {/* Orientation indicator */}
      <text
        x={rightEdge - 14}
        y={bodyY + bodyH + 17}
        textAnchor="end"
        fontSize="9.5"
        fontWeight="600"
        fill="#64748B"
        style={{ fontFamily: "var(--font-ibm-plex-sans), sans-serif" }}
      >
        Front →
      </text>
    </svg>
  );
}

export function GroupSizeSeatFinder() {
  const reducedMotion = useReducedMotion();
  const bestFitPillId = useId();
  const sliderId = useId();

  const [passengers, setPassengers] = useState(4);
  const [manualVehicleId, setManualVehicleId] = useState<VehicleId | null>(null);

  const bestFitId = useMemo(
    () => getBestFitVehicleId(passengers),
    [passengers]
  );

  const activeVehicleId = useMemo(() => {
    if (
      manualVehicleId &&
      ALL_BLUEPRINTS[manualVehicleId].seats >= passengers
    ) {
      return manualVehicleId;
    }
    return bestFitId;
  }, [manualVehicleId, passengers, bestFitId]);

  const activeBlueprint = ALL_BLUEPRINTS[activeVehicleId];
  const bestFitBlueprint = ALL_BLUEPRINTS[bestFitId];
  const bookedSeats = Math.min(passengers, activeBlueprint.seats);
  const freeSeats = Math.max(0, activeBlueprint.seats - bookedSeats);
  const fillPct = Math.round(((passengers - 1) / 48) * 100);

  function updatePassengers(next: number) {
    const clamped = Math.max(1, Math.min(49, next));
    setPassengers(clamped);
    setManualVehicleId(null);
  }

  function handleSelectSeat(seatNum: number) {
    const clamped = Math.max(1, Math.min(activeBlueprint.seats, seatNum));
    setPassengers(clamped);
    // Keep the user inside the cabin they just tapped
    setManualVehicleId(activeBlueprint.id);
  }

  function handleSelectCategory(card: (typeof SELECTOR_CARDS)[number]) {
    if (card.id === "bus") {
      const targetBus: VehicleId =
        passengers > 33 ? "bus-49" : passengers > 25 ? "bus-33" : "bus-25";
      setManualVehicleId(targetBus);
      return;
    }

    const candidate = ALL_BLUEPRINTS[card.defaultVehicleId];
    if (candidate.seats < passengers) {
      setPassengers(candidate.seats);
    }
    setManualVehicleId(card.defaultVehicleId);
  }

  function handleSelectBusSize(size: 25 | 33 | 49) {
    const id: VehicleId =
      size === 25 ? "bus-25" : size === 33 ? "bus-33" : "bus-49";
    if (passengers > size) {
      setPassengers(size);
    }
    setManualVehicleId(id);
  }

  const waUrl = buildWhatsAppUrl(
    [
      "Hi TSM Travels, please share the fare for this group size:",
      `Passengers: ${passengers}`,
      `Vehicle: ${activeBlueprint.name} (${activeBlueprint.seats} seats + driver)`,
      "Pickup area: Mangalore",
    ].join("\n")
  );

  return (
    <section
      id="seat-finder"
      aria-labelledby="seat-finder-heading"
      className="relative scroll-mt-20 overflow-x-clip border-t border-border-subtle bg-white py-14 sm:py-20"
    >
      <div className="w-full px-4 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <div className="overflow-hidden rounded-[26px] border border-border-subtle bg-white shadow-[0_28px_70px_rgba(1,11,47,0.11)] lg:grid lg:grid-cols-12">
          {/* LEFT PANEL (5 cols): Controls + Photo-Backed Vehicle Picker */}
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-5 lg:border-r lg:border-border-subtle lg:p-8">
            <div>
              <h2
                id="seat-finder-heading"
                className="font-heading text-[28px] font-bold leading-[1.08] tracking-[-0.025em] text-navy-950 sm:text-[34px]"
              >
                How many people are travelling?
              </h2>
              <p className="mt-2.5 max-w-[44ch] font-[family-name:var(--font-ibm-plex-sans)] text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                Slide your group size or tap any seat inside the cabin to pick
                the right vehicle. Every booking includes a local driver.
              </p>

              {/* Quick Group Presets */}
              <div className="mt-4 flex flex-wrap items-center gap-1.5">
                {QUICK_GROUP_PRESETS.map((preset) => {
                  const active = passengers === preset.count;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => updatePassengers(preset.count)}
                      aria-pressed={active}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center gap-1 rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta ${
                        active
                          ? "border-navy-950 bg-navy-950 text-white"
                          : "border-border-subtle bg-mist/70 text-navy-950 hover:border-navy-800 hover:bg-mist"
                      }`}
                    >
                      <span>{preset.label}</span>
                      <span
                        className={`tabular-nums ${
                          active ? "text-white/80" : "text-ink-muted"
                        }`}
                      >
                        {preset.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* 6 Real Vehicle Cards with Authentic KA-19 Fleet Thumbnails */}
              <div
                role="group"
                aria-label="Choose a TSM Travels vehicle"
                className="mt-5 grid grid-cols-2 gap-2.5"
              >
                {SELECTOR_CARDS.map((card) => {
                  const isActive = activeBlueprint.categoryId === card.id;
                  const isBestFit = bestFitBlueprint.categoryId === card.id;

                  return (
                    <m.button
                      key={card.id}
                      type="button"
                      onClick={() => handleSelectCategory(card)}
                      aria-pressed={isActive}
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      transition={{ duration: 0.12 }}
                      className={`group relative flex min-h-[68px] min-w-0 w-full cursor-pointer items-center gap-2 rounded-2xl border p-2 text-left transition-all sm:gap-2.5 sm:p-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-cta ${
                        isActive
                          ? "border-red-cta bg-[#FFF5F5] shadow-[0_8px_20px_rgba(214,13,18,0.12)]"
                          : "border-border-subtle bg-white hover:border-navy-800/35 hover:bg-mist/55"
                      }`}
                    >
                      {isBestFit ? (
                        <m.span
                          layoutId={
                            reducedMotion ? undefined : `best-fit-${bestFitPillId}`
                          }
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 34,
                          }}
                          className="absolute -top-2.5 right-2.5 z-10 rounded-full bg-navy-950 px-2 py-0.5 text-[10px] font-bold text-white shadow-xs"
                        >
                          Best fit
                        </m.span>
                      ) : null}

                      {/* Crisp real vehicle photo thumbnail */}
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-navy-950 ring-1 ring-black/10 sm:h-11 sm:w-12">
                        <Image
                          src={card.photoSrc}
                          alt=""
                          aria-hidden="true"
                          fill
                          sizes="48px"
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span
                          className={`block truncate font-heading text-[13px] font-bold leading-snug sm:text-sm ${
                            isActive ? "text-navy-950" : "text-ink"
                          }`}
                        >
                          {card.title}
                        </span>
                        <span className="mt-0.5 block truncate font-[family-name:var(--font-ibm-plex-sans)] text-[10.5px] font-medium text-ink-muted sm:text-[11px]">
                          {card.subtitle}
                        </span>
                      </div>
                    </m.button>
                  );
                })}
              </div>
            </div>

            {/* Passenger Slider + Primary CTAs */}
            <div className="mt-6 border-t border-border-subtle/80 pt-5">
              <div className="flex items-baseline justify-between gap-2">
                <label
                  htmlFor={sliderId}
                  className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-ink-muted"
                >
                  Passenger count
                </label>
                <p className="font-heading text-lg font-bold tabular-nums text-navy-950">
                  <span>{passengers}</span>{" "}
                  <span className="text-sm font-medium text-ink-muted">
                    {passengers === 1 ? "passenger" : "passengers"}
                  </span>
                </p>
              </div>

              <div className="mt-2.5 flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Decrease passengers"
                  disabled={passengers <= 1}
                  onClick={() => updatePassengers(passengers - 1)}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border-subtle bg-white text-navy-950 transition-colors hover:border-navy-950 hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-red-cta"
                >
                  <Minus strokeWidth={2.2} className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="relative flex h-8 flex-1 items-center">
                  <div
                    aria-hidden="true"
                    className="h-2 w-full overflow-hidden rounded-full bg-mist ring-1 ring-inset ring-border-subtle"
                  >
                    <div
                      className="h-full rounded-full bg-navy-950 transition-[width] duration-150"
                      style={{ width: `${fillPct}%` }}
                    />
                  </div>
                  <input
                    id={sliderId}
                    type="range"
                    min={1}
                    max={49}
                    step={1}
                    value={passengers}
                    onChange={(e) => updatePassengers(Number(e.target.value))}
                    aria-valuetext={`${passengers} ${
                      passengers === 1 ? "passenger" : "passengers"
                    }`}
                    className="absolute inset-x-0 top-1/2 m-0 h-8 w-full -translate-y-1/2 cursor-pointer appearance-none bg-transparent focus-visible:outline-none [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-[3px] [&::-moz-range-thumb]:border-red-cta [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:shadow-sm [&::-moz-range-track]:bg-transparent [&::-webkit-slider-runnable-track]:h-5 [&::-webkit-slider-runnable-track]:bg-transparent [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:border-[3px] [&::-webkit-slider-thumb]:border-red-cta [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-sm [&:focus-visible::-webkit-slider-thumb]:ring-2 [&:focus-visible::-webkit-slider-thumb]:ring-navy-950 [&:focus-visible::-webkit-slider-thumb]:ring-offset-2"
                  />
                </div>

                <button
                  type="button"
                  aria-label="Increase passengers"
                  disabled={passengers >= 49}
                  onClick={() => updatePassengers(passengers + 1)}
                  className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border-subtle bg-white text-navy-950 transition-colors hover:border-navy-950 hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-red-cta"
                >
                  <Plus strokeWidth={2.2} className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <m.a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.14 }}
                  onClick={() =>
                    trackEvent("whatsapp_click", {
                      location: "seat_finder",
                      label: `${activeBlueprint.name} for ${passengers}`,
                      vehicle: activeBlueprint.name,
                    })
                  }
                  className="inline-flex min-h-[48px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl bg-whatsapp px-3.5 text-[13px] font-semibold text-white shadow-[0_8px_20px_rgba(15,122,66,0.24)] transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-950 sm:px-4 sm:text-sm"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] shrink-0" />
                  <span className="truncate">
                    Ask fare: {activeBlueprint.name} for {passengers}
                  </span>
                </m.a>

                <a
                  href={BUSINESS.telHref}
                  aria-label={`Call TSM Travels at ${BUSINESS.phoneDisplay}`}
                  onClick={() =>
                    trackEvent("call_click", {
                      location: "seat_finder",
                      label: `${activeBlueprint.name} for ${passengers}`,
                    })
                  }
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-white text-navy-950 transition-colors hover:border-red-cta hover:bg-mist focus-visible:outline-2 focus-visible:outline-red-cta"
                >
                  <Phone
                    strokeWidth={2}
                    className="h-[18px] w-[18px] text-red-cta"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL (7 cols): Studio Showroom Stage with Realistic Cutaway */}
          <div className="flex min-w-0 flex-col justify-between border-t border-border-subtle bg-[radial-gradient(ellipse_75%_65%_at_50%_48%,#FFFFFF_0%,#EEF2F8_55%,#DFE7F2_100%)] p-5 sm:p-7 lg:col-span-7 lg:border-t-0 lg:p-8">
            {/* Top Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-heading text-xl font-bold text-navy-950 sm:text-2xl">
                  {activeBlueprint.name}
                </h3>
                {activeBlueprint.id === bestFitId ? (
                  <span className="inline-flex items-center rounded-full bg-navy-950 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                    Best fit
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-navy-950/15 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-navy-800">
                    Extra space
                  </span>
                )}
              </div>

              {/* Seat Legend */}
              <div className="flex flex-wrap items-center gap-3.5 text-xs font-medium text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-[4px] bg-gradient-to-r from-[#A8080C] to-[#E62228] shadow-xs"
                  />
                  <strong className="font-semibold tabular-nums text-navy-950">
                    {bookedSeats}
                  </strong>{" "}
                  booked
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="h-3 w-3 rounded-[4px] bg-[#3B475C]"
                  />
                  <strong className="font-semibold tabular-nums text-navy-950">
                    {freeSeats}
                  </strong>{" "}
                  free
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-3 w-3 items-center justify-center rounded-[4px] bg-[#062974] text-[8px] font-bold text-white"
                  >
                    D
                  </span>
                  Driver
                </span>
              </div>
            </div>

            {/* Bus Size Sub-Selector */}
            {activeBlueprint.categoryId === "bus" ? (
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-[family-name:var(--font-ibm-plex-sans)] text-xs font-medium text-ink-muted">
                  Coach size:
                </span>
                {([25, 33, 49] as const).map((size) => {
                  const selected = activeBlueprint.seats === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectBusSize(size)}
                      className={`inline-flex min-h-[34px] cursor-pointer items-center rounded-full border px-3 text-xs font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-red-cta ${
                        selected
                          ? "border-navy-950 bg-navy-950 text-white"
                          : "border-border-subtle bg-white text-navy-950 hover:border-navy-800"
                      }`}
                    >
                      {size} seats
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Realistic Metallic Cutaway Stage */}
            <div className="my-5 flex flex-col justify-center sm:my-7">
              <div
                className={
                  activeBlueprint.scrollableOnMobile
                    ? "no-scrollbar -mx-2 overflow-x-auto px-2 pb-1"
                    : ""
                }
              >
                <div
                  className={
                    activeBlueprint.scrollableOnMobile
                      ? "mx-auto min-w-[580px] max-w-[740px] sm:min-w-0"
                      : "mx-auto w-full max-w-[680px]"
                  }
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <m.div
                      key={activeBlueprint.id}
                      initial={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.96, y: 6 }
                      }
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={
                        reducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.97, y: -4 }
                      }
                      transition={{
                        duration: reducedMotion ? 0.14 : 0.28,
                        ease: EASE,
                      }}
                    >
                      <RealisticVehicleCutaway
                        blueprint={activeBlueprint}
                        passengers={passengers}
                        reducedMotion={reducedMotion}
                        onSelectSeat={handleSelectSeat}
                      />
                    </m.div>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-2 text-center font-[family-name:var(--font-ibm-plex-sans)] text-[11px] text-ink-muted">
                {activeBlueprint.scrollableOnMobile
                  ? "Swipe sideways on mobile to view the full coach, or tap any seat."
                  : "Tap any seat inside the cabin to update your passenger count."}
              </p>
            </div>

            {/* Bottom Real KA-19 Fleet Photo + Info Strip */}
            <div className="flex flex-col gap-3.5 rounded-2xl border border-navy-950/10 bg-white/92 p-3.5 shadow-[0_8px_24px_rgba(1,11,47,0.06)] backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-4">
              <div className="flex min-w-0 items-center gap-3.5">
                {/* Real vehicle photograph */}
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl bg-navy-950 ring-1 ring-black/10">
                  <Image
                    src={activeBlueprint.photoSrc}
                    alt={activeBlueprint.photoAlt}
                    fill
                    sizes="96px"
                    className={`object-cover ${
                      activeBlueprint.photoPos ?? "object-center"
                    }`}
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-[family-name:var(--font-ibm-plex-sans)] text-[13px] font-medium leading-snug text-ink">
                    {activeBlueprint.note}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11.5px] font-medium text-ink-muted">
                    <span className="inline-flex items-center gap-1">
                      <Users
                        strokeWidth={2}
                        className="h-3.5 w-3.5 text-navy-800"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {activeBlueprint.seats} seats
                      </span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Luggage
                        strokeWidth={2}
                        className="h-3.5 w-3.5 text-navy-800"
                        aria-hidden="true"
                      />
                      <span>{activeBlueprint.luggageHint}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Snowflake
                        strokeWidth={2}
                        className="h-3.5 w-3.5 text-navy-800"
                        aria-hidden="true"
                      />
                      <span>AC</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <UserCheck
                        strokeWidth={2}
                        className="h-3.5 w-3.5 text-red-cta"
                        aria-hidden="true"
                      />
                      <span>Driver</span>
                    </span>
                  </div>
                </div>
              </div>

              <Link
                href={activeBlueprint.detailHref}
                className="inline-flex min-h-[40px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-navy-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-navy-800 focus-visible:outline-2 focus-visible:outline-red-cta"
              >
                <span>View vehicle</span>
                <ArrowRight
                  strokeWidth={2}
                  className="h-3.5 w-3.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
