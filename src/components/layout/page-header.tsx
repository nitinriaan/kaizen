import * as React from "react";
import { Badge } from "@/components/ui/badge";

interface PageHeaderProps {
  title: string;
  subtitle: string;
  phase?: string;
  action?: React.ReactNode;
}

export function PageHeader({ title, subtitle, phase, action }: PageHeaderProps) {
  return (
    <header className="mb-6 flex flex-col gap-3 border-b border-border-subtle pb-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-2xl font-bold tracking-[-0.03em] text-ink sm:text-[28px]">{title}</h1>
          {phase && <Badge variant="accent">{phase}</Badge>}
        </div>
        <p className="max-w-2xl text-sm text-ink-secondary">{subtitle}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}
