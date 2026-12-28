import { mesopotamianPeriods } from "../mesopotamia/periods";
import { mesopotamianTimeline } from "../mesopotamia/timeline";
import { mesopotamianFigures } from "../mesopotamia/figures";
import { mesopotamianSocialOrganisation } from "../mesopotamia/socialOrganisation";
import { mesopotamianMythology } from "../mesopotamia/mythology";
import { mesopotamianArtefacts } from "../mesopotamia/artefacts";
import { mesopotamianArtworks } from "../mesopotamia/artworks";
import { mesopotamianReferences } from "../mesopotamia/references";
export const mesopotamiaDetails = {
  description:
    "Ancient Mesopotamia was not a single unified civilisation but a region that witnessed the rise and fall of numerous societies, kingdoms and empires. The Sumerians established some of the earliest known cities, while the Akkadians, Babylonians and Assyrians developed powerful states that shaped the political and cultural history of Western Asia.",

  geography:
    'Mesopotamia, meaning "land between rivers" in Greek, was situated primarily between the Tigris and Euphrates rivers, in what is now Iraq and parts of neighbouring countries. Fertile soils and irrigation systems supported agricultural production, population growth and urban development.',

  achievements: [
    "Development of cuneiform writing",
    "Establishment of early urban centres",
    "Development of written legal codes",
    "Advances in mathematics and astronomy",
    "Construction of monumental ziggurats",
    "Development of extensive irrigation systems",
    "Formation of early territorial empires",
    "Creation of literary works such as the Epic of Gilgamesh",
  ],

  legacy:
    "Mesopotamian societies laid important foundations for urban life, written administration, legal traditions and mathematical knowledge. Their sexagesimal numerical system influenced the divisions of time and angles that we continue to use today.",

  periods: mesopotamianPeriods,
  timelineEvents: mesopotamianTimeline,
  figures: mesopotamianFigures,
  socialOrganisation: mesopotamianSocialOrganisation,
  mythology: mesopotamianMythology,
  artefacts: mesopotamianArtefacts,
  artworks: mesopotamianArtworks,
  references: mesopotamianReferences,
};
