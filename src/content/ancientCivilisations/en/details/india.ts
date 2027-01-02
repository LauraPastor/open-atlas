import type {
    Civilisation,
    CivilisationDetails,
} from '../../../../types/civilisation'
import { indianPeriods } from '../india/periods'
import { indianTimeline } from '../india/timeline'
import { indianFigures } from '../india/figures'
import { indianSocialOrganisation } from '../india/socialOrganisation'
import { indianMythology } from '../india/mythology'

export const indiaDetails = {
  description:
    "Ancient India encompasses a diverse collection of societies, kingdoms and empires that developed across the Indian subcontinent. Its early urban history is associated with the Indus Valley Civilisation, followed by the development of Vedic traditions, regional states and major empires. The Mauryan and Gupta periods witnessed significant political, intellectual, religious and artistic developments, alongside flourishing regional cultures.",

  geography:
    "The Indian subcontinent is shaped by the Himalayan mountain range, the fertile plains of the Indus and Ganges rivers, the Thar Desert and the Deccan Plateau. Seasonal monsoon rains influenced agriculture and settlement, while maritime and overland trade routes connected South Asia with Central Asia, the Middle East and Southeast Asia.",

  achievements: [
    "Advanced urban planning and drainage systems",
    "Standardised weights and measures",
    "Development of Sanskrit literature and grammar",
    "Hindu, Buddhist and Jain philosophical traditions",
    "Advances in mathematics and decimal place-value notation",
    "Astronomical observations and calculations",
    "Medical knowledge and early Ayurvedic traditions",
    "Sophisticated metallurgy and craftsmanship",
    "Stupas, rock-cut architecture and religious sculpture",
    "Extensive overland and maritime trade networks",
  ],

  legacy:
    "Ancient Indian societies profoundly influenced the religious, philosophical, scientific and artistic development of Asia and the wider world. Hinduism, Buddhism and Jainism remain living traditions, while Indian contributions to mathematics, astronomy, medicine, literature and architecture continued to develop throughout subsequent centuries.",
    references: [],
    periods: indianPeriods,
    timelineEvents: indianTimeline,
    figures: indianFigures,
    socialOrganisation: indianSocialOrganisation,
    mythology: indianMythology,
} satisfies Omit<CivilisationDetails, keyof Civilisation>;