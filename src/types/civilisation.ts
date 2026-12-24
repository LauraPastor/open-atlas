import type { CivilisationPeriod } from "./civilisationPeriod";
import type { TimelineEvent } from "./timeline";
import type { HistoricalFigure } from "./historicalFigure";
export interface Civilisation {
  id: string;
  slug: string;
  title: string;
  startYear: number;
  endYear: number;
  region: string;
  summary: string;
  image: string;
  imageAlt: string;
}
export interface CivilisationDetails extends Civilisation {
  description: string;
  geography: string;
  achievements: string[];
  legacy: string;
  periods?: CivilisationPeriod[];
  timelineEvents?: TimelineEvent[];
  figures?: HistoricalFigure[];
}
