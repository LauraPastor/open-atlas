import type { ImageAttribution } from "./imageAttribution";
export interface Artwork {
  id: string;
  title: string;
  category: string;
  date: string;
  location: string;
  description: string;
  image: string;
  imageAlt: string;
  significance?: string;
  imageAttribution?: ImageAttribution;
}
