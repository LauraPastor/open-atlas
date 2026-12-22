import type { Civilisation } from "../../../types/civilisation";

export const civilisations: Civilisation[] = [
  {
    id: "mesopotamia",
    slug: "mesopotamia",
    title: "Ancient Mesopotamia",
    startYear: -3500,
    endYear: -539,
    region: "Western Asia",
    summary:
      "The land between the Tigris and Euphrates rivers, where the Sumerians, Akkadians, Babylonians and Assyrians developed some of the earliest urban societies and writing systems.",
    image: "/images/ancient-civilisations/mesopotamia.jpg",
    imageAlt: "Ancient Mesopotamian ziggurat",
  },
  {
    id: "egypt",
    slug: "egypt",
    title: "Ancient Egypt",
    startYear: -3100,
    endYear: -30,
    region: "Northeastern Africa",
    summary:
      "A civilisation shaped by the Nile River, renowned for its monumental architecture, religious beliefs, hieroglyphic writing and powerful pharaohs.",
    image: "/images/ancient-civilisations/egypt.jpg",
    imageAlt: "Pyramids of ancient Egypt",
  },
  {
    id: "greece",
    slug: "greece",
    title: "Ancient Greece",
    startYear: -800,
    endYear: -146,
    region: "Southeastern Europe",
    summary:
      "A world of independent city-states whose achievements in philosophy, democracy, mathematics, literature and art profoundly influenced later societies.",
    image: "/images/ancient-civilisations/greece.jpg",
    imageAlt: "Parthenon in Athens",
  },
  {
    id: "rome",
    slug: "rome",
    title: "Ancient Rome",
    startYear: -753,
    endYear: 476,
    region: "Mediterranean",
    summary:
      "From a small settlement to a vast empire, Rome developed influential systems of law, government, engineering and urban infrastructure.",
    image: "/images/ancient-civilisations/rome.jpg",
    imageAlt: "Colosseum in Rome",
  },
  {
    id: "china",
    slug: "china",
    title: "Ancient China",
    startYear: -1600,
    endYear: 220,
    region: "Eastern Asia",
    summary:
      "A civilisation shaped by successive dynasties, philosophical traditions, technological innovations and the development of centralised imperial government.",
    image: "/images/ancient-civilisations/china.jpg",
    imageAlt: "Terracotta Army of ancient China",
  },
];
