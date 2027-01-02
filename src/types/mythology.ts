import type { ImageAttribution } from "./imageAttribution";
import type { PhilosophicalConcept } from "./philosophicalConcept";
import type { SacredText } from "./sacredText";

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
  traditions?: string[];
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
  traditions?: ReligiousTradition[];
  concepts?: PhilosophicalConcept[];
  sacredTexts?: SacredText[];
}

export interface ReligiousTradition {
  id: string;
  name: string;
  origin: string;
  description: string;
  beliefs: string[];
  practices: string[];
  image?: string;
  imageAlt?: string;
  imageAttribution?: ImageAttribution;
}
