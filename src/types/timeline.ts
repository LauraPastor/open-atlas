export type TimelineCategory =
  | "period"
  | "event"
  | "discovery"
  | "artefact"
  | "person"
  | "monument";

export type TimelineFilter = "all" | TimelineCategory;

export interface TimelineEvent {
  id: string;
  title: string;
  startYear: number;
  endYear?: number;
  description: string;
  category: TimelineCategory;
  periodId?: string;
  image?: string;
  path?: string;
}
