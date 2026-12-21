export type ReferenceCategory = "book" | "museum" | "academic" | "website";

export interface Reference {
  id: string;
  title: string;
  author: string;
  category: ReferenceCategory;
  description: string;
  url?: string;
  publicationYear?: number;
}
