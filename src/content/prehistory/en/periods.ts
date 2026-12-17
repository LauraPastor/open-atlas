import type { HistoricalPeriod } from "../../../types/historicalPeriod";

export const periods: HistoricalPeriod[] = [
  {
    id: "period-001",
    slug: "palaeolithic",
    title: "Palaeolithic",
    startYear: -3300000,
    endYear: -10000,
    summary:
      "The earliest and longest period of human technological development.",
    description:
      "The Palaeolithic, also known as the Old Stone Age, was characterised by the development of stone tools, hunter-gatherer societies, human evolution and the emergence of symbolic expression.",
    characteristics: [
      "Stone tool production",
      "Hunter-gatherer societies",
      "Control of fire",
      "Human evolution",
      "Cave paintings and portable art",
    ],
    image: "/images/prehistory/palaeolithic.jpg",
  },
  {
    id: "period-002",
    slug: "mesolithic",
    title: "Mesolithic",
    startYear: -10000,
    endYear: -6000,
    summary: "A transitional period between the Palaeolithic and Neolithic.",
    description:
      "The Mesolithic was characterised in many regions by adaptation to changing environments following the last Ice Age, increasingly specialised tools and new subsistence strategies.",
    characteristics: [
      "Microlithic tools",
      "Fishing and hunting",
      "Adaptation to warmer climates",
      "Increasingly settled communities",
    ],
    image: "/images/prehistory/mesolithic.jpg",
  },
  {
    id: "period-003",
    slug: "neolithic",
    title: "Neolithic",
    startYear: -10000,
    endYear: -3000,
    summary: "The emergence and spread of farming and settled communities.",
    description:
      "The Neolithic marked a major transformation in human societies, as agriculture, animal domestication and permanent settlements developed independently or spread across different regions.",
    characteristics: [
      "Agriculture",
      "Animal domestication",
      "Permanent settlements",
      "Pottery",
      "Megalithic architecture",
    ],
    image: "/images/prehistory/neolithic.jpg",
  },
  {
    id: "period-004",
    slug: "metal-ages",
    title: "Metal Ages",
    startYear: -5000,
    endYear: -500,
    summary:
      "The development of metallurgy and increasingly complex societies.",
    description:
      "The Metal Ages encompass technological and social transformations associated with the use of copper, bronze and iron, alongside expanding trade networks and increasingly complex political structures.",
    characteristics: [
      "Metallurgy",
      "Specialised craftsmanship",
      "Long-distance trade",
      "Social stratification",
      "Urban development",
    ],
    image: "/images/prehistory/metal-ages.jpg",
  },
];
