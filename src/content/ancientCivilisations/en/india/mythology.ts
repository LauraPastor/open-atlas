import type { Mythology } from "../../../../types/mythology";
import { indianTraditions } from "./traditions";
import { indianConcepts } from "./concepts";
import { indianDeities } from "./deities";
import { indianSacredTexts } from "./sacredTexts";
import { indianMyths } from "./myths";

export const indianMythology: Mythology = {
  beliefs:
    "Ancient India developed diverse religious and philosophical traditions. From the poorly understood ritual practices of the Indus Valley Civilisation to Vedic religion and the development of Hinduism, Buddhism and Jainism, religious thought explored cosmic order, ethical conduct, consciousness, rebirth and spiritual liberation. These traditions coexisted, interacted and influenced one another over centuries.",

  traditions: indianTraditions,
  concepts: indianConcepts,
  deities: indianDeities,
  sacredTexts: indianSacredTexts,
  myths: indianMyths,
};
