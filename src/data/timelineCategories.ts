import type { TimelineCategory } from "../types/timeline";

interface CategoryConfig {
  label: string;
  pluralLabel: string;
  badgeClass: string;
  markerClass: string;
}

export const timelineCategories: Record<TimelineCategory, CategoryConfig> = {
  period: {
    label: "Historical period",
    pluralLabel: "Periods",
    badgeClass: "bg-amber-100 text-amber-900",
    markerClass: "bg-amber-700",
  },

  event: {
    label: "Historical event",
    pluralLabel: "Events",
    badgeClass: "bg-blue-100 text-blue-900",
    markerClass: "bg-blue-700",
  },

  discovery: {
    label: "Discovery",
    pluralLabel: "Discoveries",
    badgeClass: "bg-emerald-100 text-emerald-900",
    markerClass: "bg-emerald-700",
  },

  artefact: {
    label: "Artefact",
    pluralLabel: "Artefacts",
    badgeClass: "bg-orange-100 text-orange-900",
    markerClass: "bg-orange-700",
  },

  person: {
    label: "Historical figure",
    pluralLabel: "People",
    badgeClass: "bg-violet-100 text-violet-900",
    markerClass: "bg-violet-700",
  },
  monument: {
    label: "Monument",
    pluralLabel: "Monuments",
    badgeClass: "bg-pink-100 text-pink-900",
    markerClass: "bg-pink-700",
  },
};
