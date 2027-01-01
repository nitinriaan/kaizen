import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  tone?: "accent" | "ink" | "success" | "warning";
}

const toneMap: Record<NonNullable<ProgressProps["tone"]>, string> = {
  accent: "bg-accent",
  ink: "bg-ink",
  success: "bg-success",
  warning: "bg-warning",
};

function Progress({ value, max = 100, tone = "accent", className, ...props }: ProgressProps) {
  const safeMax = max > 0 ? max : 100;
  const pct = Math.min(100, Math.max(0, (value / safeMax) * 100));

  return (
    <div
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-elevated", className)}
      {...props}
    >
      <div
        className={cn("h-full rounded-full transition-[width] duration-300", toneMap[tone])}
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export { Progress };
