import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import {
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/StaggerReveal";

const CIRCLE_LANDMARKS = [
  {
    name: "Kudroli Temple",
    sub: "Mangalore City",
    src: "/images/destinations/kudroli-gokarnanatheshwara-temple-real.jpg",
    alt: "Kudroli Gokarnanatheshwara Temple in Mangalore",
    href: "#book",
  },
  {
    name: "Bekal Fort",
    sub: "Approx. 64 km",
    src: "/images/destinations/bekal-fort-kasaragod-real.jpg",
    alt: "Bekal Fort along the Arabian Sea south of Mangalore",
    href: "/outstation-taxi-mangalore",
  },
  {
    name: "Coorg Falls",
    sub: "Approx. 135 km",
    src: "/images/destinations/coorg-abbey-falls-real.jpg",
    alt: "Abbey Falls in Madikeri, Coorg",
    href: "/mangalore-to-coorg-taxi",
    featured: true,
  },
  {
    name: "Udupi Matha",
    sub: "Approx. 60 km",
    src: "/images/destinations/udupi-sri-krishna-matha-real.jpg",
    alt: "Udupi Sri Krishna Matha entrance",
    href: "/mangalore-to-udupi-taxi",
  },
  {
    name: "Malpe Coast",
    sub: "Coastal Sunset",
    src: "/images/destinations/malpe-beach-sunset-real.jpg",
    alt: "Malpe Beach sunset near Udupi and Mangalore",
    href: "/mangalore-to-udupi-taxi",
  },
];

/**
 * Traviu Band 7: 5 large circular genuine coastal & temple photo medallions in a crisp horizontal showcase row.
 */
export function CoastalCircleGallery() {
  return (
    <section
      aria-label="Coastal Karnataka and Mangalore sightseeing photo strip"
      className="bg-white py-10 sm:py-14"
    >
      <div className="w-full px-5 sm:px-8 lg:px-14 xl:px-20 2xl:px-28">
        <StaggerContainer
          as="div"
          stagger={0.06}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6"
        >
          {CIRCLE_LANDMARKS.map((item, idx) => (
            <StaggerItem
              key={item.name}
              y={10}
              className={idx === 4 ? "col-span-2 mx-auto w-1/2 sm:col-span-1 sm:w-full" : ""}
            >
              <Link
                href={item.href}
                className="group relative block aspect-square w-full overflow-hidden rounded-full bg-mist shadow-[var(--shadow-card)] after:pointer-events-none after:absolute after:inset-0 after:rounded-full after:outline after:outline-1 after:-outline-offset-1 after:outline-[oklch(0_0_0/0.12)]"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 210px"
                  className="object-cover transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-108"
                />
                <div
                  className={`absolute inset-0 flex flex-col items-center justify-center p-3 text-center text-white transition-opacity duration-200 ${
                    item.featured
                      ? "bg-navy-950/48 opacity-100"
                      : "bg-gradient-to-t from-navy-950/82 via-navy-950/40 to-transparent opacity-100 [@media(hover:hover)]:bg-navy-950/55 [@media(hover:hover)]:bg-none [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100"
                  }`}
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-xs">
                    <Plus strokeWidth={2.2} className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 font-heading text-xs font-bold sm:text-sm">
                    {item.name}
                  </span>
                  <span className="text-[11px] text-white/85">{item.sub}</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
