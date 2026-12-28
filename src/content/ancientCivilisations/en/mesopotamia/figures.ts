import type { HistoricalFigure } from "../../../../types/historicalFigure";

export const mesopotamianFigures: HistoricalFigure[] = [
  {
    id: "sargon-of-akkad",
    name: "Sargon of Akkad",
    lifespan: "Reigned c. 2334–2279 BCE",
    role: "Founder of the Akkadian Empire",
    periodId: "akkadian",
    description:
      "Sargon united numerous Mesopotamian city-states under a central authority, establishing one of the earliest known territorial empires.",
    achievements: [
      "Foundation of the Akkadian Empire",
      "Political unification of much of Mesopotamia",
      "Development of imperial administration",
    ],
  },
  {
    id: "enheduanna",
    name: "Enheduanna",
    lifespan: "23rd century BCE",
    role: "High priestess and poet",
    periodId: "akkadian",
    description:
      "Daughter of Sargon of Akkad and high priestess of the moon god Nanna at Ur. She is widely regarded as the earliest known named author in world literature, although the attribution of some works remains debated.",
    achievements: [
      "Composition of influential religious hymns",
      "Literary works dedicated to the goddess Inanna",
      "Integration of religious and political traditions",
    ],
    image: "/images/ancient-civilisations/mesopotamia/figures/enheduanna.jpg",
    imageAlt:
      "Disk of Enheduanna depicting the high priestess during a religious ceremony",
  },
  {
    id: "nar am-sin".replace(" ", ""),
    name: "Naram-Sin",
    lifespan: "Reigned c. 2254–2218 BCE",
    role: "Akkadian emperor",
    periodId: "akkadian",
    description:
      "Grandson of Sargon, Naram-Sin expanded Akkadian power and adopted divine kingship, presenting himself as a god during his lifetime.",
    achievements: [
      "Expansion of the Akkadian Empire",
      "Development of divine kingship",
      "Commissioning of the Victory Stele",
    ],
    image: "/images/ancient-civilisations/mesopotamia/figures/naram-sin.jpg",
    imageAlt: "Victory Stele of Naram-Sin depicting the Akkadian ruler",
  },
  {
    id: "ur-nammu",
    name: "Ur-Nammu",
    lifespan: "Reigned c. 2112–2095 BCE",
    role: "Founder of the Third Dynasty of Ur",
    periodId: "ur-iii",
    description:
      "Ur-Nammu established a powerful state in southern Mesopotamia and initiated major architectural and administrative reforms.",
    achievements: [
      "Foundation of the Third Dynasty of Ur",
      "Construction of the Great Ziggurat of Ur",
      "Legal tradition associated with the Code of Ur-Nammu",
    ],
  },
  {
    id: "hammurabi",
    name: "Hammurabi",
    lifespan: "Reigned c. 1792–1750 BCE",
    role: "King of Babylon and lawgiver",
    periodId: "old-babylonian",
    description:
      "Hammurabi transformed Babylon into a major political power and commissioned one of the most famous surviving collections of ancient laws.",
    achievements: [
      "Expansion of Babylonian political power",
      "Code of Hammurabi",
      "Consolidation of royal administration",
    ],
    image: "/images/ancient-civilisations/mesopotamia/figures/hammurabi.jpg",
    imageAlt: "Relief depicting Hammurabi standing before the god Shamash",
  },
  {
    id: "ashurbanipal",
    name: "Ashurbanipal",
    lifespan: "Reigned c. 669–631 BCE",
    role: "Assyrian king and patron of knowledge",
    periodId: "assyrian",
    description:
      "One of the last powerful Assyrian rulers, Ashurbanipal assembled an extensive collection of cuneiform tablets at Nineveh, preserving important works of Mesopotamian literature.",
    achievements: [
      "Establishment of the Library of Ashurbanipal",
      "Preservation of the Epic of Gilgamesh",
      "Patronage of monumental art and architecture",
    ],
  },
  {
    id: "nebuchadnezzar-ii",
    name: "Nebuchadnezzar II",
    lifespan: "Reigned 605–562 BCE",
    role: "Neo-Babylonian king",
    periodId: "neo-babylonian",
    description:
      "Nebuchadnezzar II transformed Babylon into one of the most impressive cities of the ancient world through extensive architectural and urban development.",
    achievements: [
      "Expansion of the Neo-Babylonian Empire",
      "Construction of the Ishtar Gate",
      "Reconstruction and monumental development of Babylon",
    ],
  },
  {
    id: "nab urimannu".replace(" ", ""),
    name: "Naburimannu",
    lifespan: "Possibly 6th–5th century BCE",
    role: "Babylonian astronomer",
    periodId: "neo-babylonian",
    description:
      "A Babylonian astronomer traditionally associated with mathematical methods for calculating lunar movements. His precise lifetime and individual contributions remain uncertain.",
    achievements: [
      "Contributions attributed to mathematical astronomy",
      "Calculation of lunar phenomena",
    ],
  },
];
