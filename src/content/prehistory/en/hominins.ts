import type { Hominin } from "../../../types/hominin";

export const hominins: Hominin[] = [
  {
    id: "australopithecus-afarensis",
    name: "Australopithecus afarensis",
    startYear: -3900000,
    endYear: -2900000,
    region: "Eastern Africa",
    brainCapacity: "375–550 cm³",
    description:
      "An early hominin combining habitual bipedal walking with adaptations for climbing trees. Lucy is its most famous fossil specimen.",
    characteristics: [
      "Habitual bipedalism",
      "Relatively small brain",
      "Adaptations for climbing",
    ],
    image: "/images/prehistory/evolution/australopithecus.jpg",
    imageAlt: "Reconstruction of Australopithecus afarensis",
  },
  {
    id: "homo-habilis",
    name: "Homo habilis",
    startYear: -2400000,
    endYear: -1400000,
    region: "Eastern and Southern Africa",
    brainCapacity: "500–700 cm³",
    description:
      "One of the earliest recognised species of the genus Homo, traditionally associated with early stone tool technology.",
    characteristics: [
      "Early stone tool use",
      "Increased brain size",
      "Smaller teeth than earlier hominins",
    ],
    image: "/images/prehistory/evolution/homo-habilis.jpg",
    imageAlt: "Reconstruction of Homo habilis",
  },
  {
    id: "homo-erectus",
    name: "Homo erectus",
    startYear: -1900000,
    endYear: -110000,
    region: "Africa and Asia",
    brainCapacity: "550–1250 cm³",
    description:
      "A remarkably long-lived human species associated with major geographical expansion and technological developments.",
    characteristics: [
      "Expansion beyond Africa",
      "Modern-like body proportions",
      "Associated with Acheulean tools",
      "Evidence of fire use at some sites",
    ],
    image: "/images/prehistory/evolution/homo-erectus.jpg",
    imageAlt: "Reconstruction of Homo erectus",
  },
  {
    id: "homo-floresiensis",
    name: "Homo floresiensis",
    startYear: -1000000,
    endYear: -50000,
    region: "Flores, Indonesia",
    brainCapacity: "Approximately 426 cm³",
    description:
      "A small-statured hominin species that lived on the island of Flores, known for its unique anatomical features and cultural adaptations.",
    characteristics: [
      "Small body size",
      "Distinctive cranial features",
      "Evidence of tool use",
    ],
    image: "/images/prehistory/evolution/homo-floresiensis.jpg",
    imageAlt: "Reconstruction of Homo floresiensis",
  },
  {
    id: "homo-neanderthalensis",
    name: "Homo neanderthalensis",
    startYear: -400000,
    endYear: -40000,
    region: "Europe and Western Asia",
    brainCapacity: "1200–1750 cm³",
    description:
      "A close evolutionary relative of modern humans, adapted to diverse environments and capable of complex cultural behaviour.",
    characteristics: [
      "Robust physical structure",
      "Sophisticated stone tools",
      "Care for injured individuals",
      "Interbreeding with Homo sapiens",
    ],
    image: "/images/prehistory/evolution/neanderthal.jpg",
    imageAlt: "Reconstruction of a Neanderthal",
  },
  {
    id: "homo-sapiens",
    name: "Homo sapiens",
    startYear: -300000,
    endYear: null,
    region: "Originated in Africa; worldwide today",
    brainCapacity: "Approximately 1300 cm³ on average",
    description:
      "Our own species, characterised by extensive cultural diversity, complex symbolic communication and remarkable adaptability.",
    characteristics: [
      "Complex symbolic expression",
      "Advanced language",
      "Cumulative cultural knowledge",
      "Global geographical expansion",
    ],
    image: "/images/prehistory/evolution/homo-sapiens.jpg",
    imageAlt: "Reconstruction of an early Homo sapiens",
  },
];
