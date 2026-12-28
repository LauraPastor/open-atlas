import type { ImageAttribution } from "./imageAttribution";

export interface Deity {
  id: string;
  name: string;
  alternativeNames?: string[];
  domain: string;
  description: string;
  symbols: string[];
  image?: string;
  imageAlt?: string;
  imageAttribution?: ImageAttribution;
}

export interface Myth {
  id: string;
  title: string;
  summary: string;
  significance: string;
  relatedDeityIds: string[];
}

export interface Mythology {
  beliefs: string;
  deities: Deity[];
  myths: Myth[];
}
