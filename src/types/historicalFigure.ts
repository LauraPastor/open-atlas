import type { ImageAttribution } from "./imageAttribution";

export interface HistoricalFigure {
  id: string;
  name: string;
  lifespan: string;
  role: string;
  periodId: string;
  description: string;
  achievements: string[];
  image?: string;
  imageAlt?: string;
  imageAttribution?: ImageAttribution;
}
