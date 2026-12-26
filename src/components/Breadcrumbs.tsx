import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/lib/schema";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  dark?: boolean;
}

export function Breadcrumbs({ items, dark = true }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {idx > 0 ? (
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${
                    dark ? "text-white/50" : "text-ink-muted"
                  }`}
                  aria-hidden="true"
                />
              ) : null}
              {isLast ? (
                <span
                  aria-current="page"
                  className={
                    dark
                      ? "font-medium text-white/95"
                      : "font-medium text-ink"
                  }
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={
                    dark
                      ? "text-white/75 underline-offset-4 hover:text-white hover:underline"
                      : "text-ink-muted underline-offset-4 hover:text-navy-800 hover:underline"
                  }
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
