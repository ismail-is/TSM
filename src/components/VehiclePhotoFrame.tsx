import Image from "next/image";
import { Camera } from "lucide-react";

interface VehiclePhotoFrameProps {
  src: string | null;
  alt: string;
  label: string;
  expectedPath: string;
  priority?: boolean;
  darkSurface?: boolean;
  aspectClassName?: string;
}

/**
 * Renders a real vehicle photo via next/image when supplied.
 * When missing, shows a clean, human-readable photo placeholder rather than AI-generated car art.
 */
export function VehiclePhotoFrame({
  src,
  alt,
  label,
  expectedPath,
  priority = false,
  darkSurface = false,
  aspectClassName = "aspect-[16/10]",
  radiusClassName = "rounded-lg",
  flush = false,
}: VehiclePhotoFrameProps & { radiusClassName?: string; flush?: boolean }) {
  if (src) {
    return (
      <div
        className={`relative w-full overflow-hidden bg-navy-950/5 after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:outline after:outline-1 after:-outline-offset-1 ${
          darkSurface
            ? "after:outline-[oklch(1_0_0/0.1)]"
            : "after:outline-[oklch(0_0_0/0.1)]"
        } ${radiusClassName} ${aspectClassName}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
          className="object-cover object-center transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} (vehicle photo placeholder)`}
      data-expected-photo={expectedPath}
      className={`relative flex w-full flex-col items-center justify-center px-6 py-8 text-center ${
        flush ? "" : "border"
      } ${radiusClassName} ${aspectClassName} ${
        darkSurface
          ? "border-white/20 bg-navy-800/35 text-white"
          : "border-border-subtle bg-mist/90 text-ink"
      }`}
    >
      <Camera
        strokeWidth={1.75}
        className={`mb-2.5 h-6 w-6 ${
          darkSurface ? "text-white/75" : "text-navy-800"
        }`}
        aria-hidden="true"
      />
      <p className="font-heading text-sm font-semibold tracking-tight">
        {label}
      </p>
      <p
        className={`mt-1 text-xs ${
          darkSurface ? "text-white/70" : "text-ink-muted"
        }`}
      >
        Real vehicle photo placeholder
      </p>
    </div>
  );
}
