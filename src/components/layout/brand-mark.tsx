import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <Link
      href="/"
      className={cn("group inline-flex flex-col focus-visible:outline-none", className)}
      aria-label="KAIZEN Home"
    >
      <span className="flex items-baseline gap-0.5 text-xl font-bold tracking-[-0.04em] text-ink">
        KAIZEN
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125" />
      </span>
      {!compact && (
        <span className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-ink-secondary uppercase">
          改善 · Continuous Improvement
        </span>
      )}
    </Link>
  );
}
