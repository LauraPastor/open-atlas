export interface ComparisonRow {
  id: string;
  aspect: string;
  values: string[];
}

export interface Comparison {
  columns: string[];
  rows: ComparisonRow[];
  note?: string;
}
