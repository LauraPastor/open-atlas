import type { ImageAttribution } from "./imageAttribution";
export interface Artefact {
  id: string;
  title: string;
  year: number;
  periodId: string;
  location: string;
  material: string;
  description: string;
  image: string;
  imageAlt: string;
  imageAttribution?: ImageAttribution;
}
