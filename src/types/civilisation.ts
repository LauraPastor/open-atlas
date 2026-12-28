import type { CivilisationPeriod } from "./civilisationPeriod";
import type { TimelineEvent } from "./timeline";
import type { HistoricalFigure } from "./historicalFigure";
import type { Comparison } from "./comparison";
import type { Mythology } from "./mythology";
import type { Artefact } from "./artefact";
import type { Artwork } from "./artwork";
import type { Reference } from "./reference";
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
  socialOrganisation?: Comparison;
  mythology?: Mythology;
  artefacts?: Artefact[];
  artworks?: Artwork[];
  references?: Reference[];
}
