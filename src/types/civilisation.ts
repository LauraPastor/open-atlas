import type { CivilisationPeriod } from "./civilisationPeriod";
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
}
