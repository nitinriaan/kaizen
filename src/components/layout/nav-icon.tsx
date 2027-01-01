import {
  Activity,
  BarChart3,
  Dumbbell,
  Flame,
  LayoutDashboard,
  MoonStar,
  Scale,
  Settings,
  Target,
  type LucideProps,
} from "lucide-react";
import type { NavIconKey } from "@/lib/navigation";

const ICON_MAP = {
  dashboard: LayoutDashboard,
  training: Dumbbell,
  nutrition: Flame,
  body: Scale,
  recovery: MoonStar,
  activity: Activity,
  analytics: BarChart3,
  goals: Target,
  settings: Settings,
} as const;

export function NavIcon({ icon, ...props }: { icon: NavIconKey } & LucideProps) {
  const Icon = ICON_MAP[icon];
  return <Icon aria-hidden="true" {...props} />;
}
