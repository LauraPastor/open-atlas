export type TimelineCategory =
  | "period"
  | "event"
  | "discovery"
  | "artefact"
  | "person";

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
