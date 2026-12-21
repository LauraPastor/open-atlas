import type { ImageAttribution } from "./imageAttribution";
export interface Hominin {
  id: string;
  name: string;
  startYear: number;
  endYear: number | null;
  region: string;
  brainCapacity: string;
  description: string;
  characteristics: string[];
  image: string;
  imageAlt: string;
  imageAttribution?: ImageAttribution;
}
