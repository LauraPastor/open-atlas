export interface HistoricalPeriod {
  id: string;
  slug: string;
  title: string;
  startYear: number;
  endYear: number;
  summary: string;
  description: string;
  characteristics: string[];
  image?: string;
}
