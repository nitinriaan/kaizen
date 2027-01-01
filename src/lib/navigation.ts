export type NavIconKey =
  | "dashboard"
  | "training"
  | "nutrition"
  | "body"
  | "recovery"
  | "activity"
  | "analytics"
  | "goals"
  | "settings";

export interface NavItem {
  id: NavIconKey;
  label: string;
  href: string;
  description: string;
  phase: string;
  mobilePrimary?: boolean;
}

export const MODULE_NAV: NavItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/",
    description: "Overall 16-week transformation command center and daily readiness.",
    phase: "Phase 8",
    mobilePrimary: true,
  },
  {
    id: "training",
    label: "Training",
    href: "/training",
    description: "Workouts, templates, sets, reps, load, RPE, rest timer and PR detection.",
    phase: "Phase 4",
    mobilePrimary: true,
  },
  {
    id: "nutrition",
    label: "Nutrition",
    href: "/nutrition",
    description: "Daily calories, protein/carbs/fat macros, saved meals and hydration.",
    phase: "Phase 5",
    mobilePrimary: true,
  },
  {
    id: "body",
    label: "Body",
    href: "/body",
    description: "Daily weight with 7-day average, measurements and private WebP progress photos.",
    phase: "Phase 6",
    mobilePrimary: true,
  },
  {
    id: "recovery",
    label: "Recovery",
    href: "/recovery",
    description: "Sleep duration and quality, soreness, fatigue, stress and rest days.",
    phase: "Phase 7",
  },
  {
    id: "activity",
    label: "Activity",
    href: "/activity",
    description: "Daily steps, cardio sessions and badminton match tracking.",
    phase: "Phase 7",
  },
  {
    id: "analytics",
    label: "Analytics",
    href: "/analytics",
    description: "Weekly and monthly progress charts, muscle volume and correlations.",
    phase: "Phase 9",
  },
  {
    id: "goals",
    label: "Goals",
    href: "/goals",
    description: "16-week cycle targets, milestones, daily habits and consistency streaks.",
    phase: "Phase 3",
  },
];

export const SETTINGS_NAV: NavItem = {
  id: "settings",
  label: "Settings",
  href: "/settings",
  description: "Profile, units, daily targets, free-tier guardrails and JSON/CSV exports.",
  phase: "Phase 2 & 10",
};

export const MOBILE_PRIMARY_NAV = MODULE_NAV.filter((item) => item.mobilePrimary);
export const MOBILE_SECONDARY_NAV = [...MODULE_NAV.filter((item) => !item.mobilePrimary), SETTINGS_NAV];
