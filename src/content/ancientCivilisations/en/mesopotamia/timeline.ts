import type { TimelineEvent } from "../../../../types/timeline";

export const mesopotamianTimeline: TimelineEvent[] = [
  {
    id: "rise-of-uruk",
    title: "Urban expansion of Uruk",
    startYear: -3500,
    description:
      "Uruk develops into one of the earliest major urban centres, supported by agriculture, trade and increasingly complex administrative systems.",
    category: "event",
    periodId: "uruk",
  },
  {
    id: "invention-of-writing",
    title: "Emergence of writing",
    startYear: -3400,
    description:
      "Early writing systems emerge in southern Mesopotamia, initially used primarily for recording economic transactions and administrative information.",
    category: "discovery",
    periodId: "uruk",
  },
  {
    id: "akkadian-empire-founded",
    title: "Foundation of the Akkadian Empire",
    startYear: -2334,
    description:
      "Sargon of Akkad establishes an empire that unites much of Mesopotamia under a central political authority.",
    category: "event",
    periodId: "akkadian",
  },
  {
    id: "ziggurat-of-ur",
    title: "Construction of the Great Ziggurat of Ur",
    startYear: -2100,
    description:
      "Ur-Nammu initiates the construction of a monumental religious complex dedicated to Nanna, the Mesopotamian moon god.",
    category: "monument",
    periodId: "ur-iii",
    image: "/images/ancient-civilisations/mesopotamia/ziggurat-of-ur.jpg",
  },
  {
    id: "code-of-ur-nammu",
    title: "Code of Ur-Nammu",
    startYear: -2100,
    description:
      "One of the oldest surviving collections of written laws establishes penalties and regulations governing aspects of social life.",
    category: "event",
    periodId: "ur-iii",
  },
  {
    id: "code-of-hammurabi",
    title: "Code of Hammurabi",
    startYear: -1750,
    description:
      "Hammurabi commissions a collection of laws addressing property, commerce, family relationships and criminal offences.",
    category: "artefact",
    periodId: "old-babylonian",
    image: "/images/ancient-civilisations/mesopotamia/code-of-hammurabi.jpg",
  },
  {
    id: "neo-assyrian-empire",
    title: "Rise of the Neo-Assyrian Empire",
    startYear: -911,
    description:
      "Assyria enters a period of imperial expansion, eventually becoming the dominant political power across much of Western Asia.",
    category: "event",
    periodId: "assyrian",
  },
  {
    id: "library-of-ashurbanipal",
    title: "Library of Ashurbanipal",
    startYear: -650,
    description:
      "Thousands of cuneiform tablets are assembled at Nineveh, preserving literary, religious, scientific and administrative knowledge.",
    category: "event",
    periodId: "assyrian",
  },
  {
    id: "fall-of-nineveh",
    title: "Fall of Nineveh",
    startYear: -612,
    description:
      "A coalition of Babylonians and Medes captures Nineveh, accelerating the collapse of the Neo-Assyrian Empire.",
    category: "event",
    periodId: "assyrian",
  },
  {
    id: "ishtar-gate",
    title: "Construction of the Ishtar Gate",
    startYear: -575,
    description:
      "Nebuchadnezzar II commissions a monumental gateway to Babylon, decorated with glazed bricks and representations of sacred animals.",
    category: "monument",
    periodId: "neo-babylonian",
    image: "/images/ancient-civilisations/mesopotamia/ishtar-gate.jpg",
  },
  {
    id: "persian-conquest",
    title: "Persian conquest of Babylon",
    startYear: -539,
    description:
      "Cyrus the Great captures Babylon, incorporating Mesopotamia into the Achaemenid Persian Empire and ending Neo-Babylonian political independence.",
    category: "event",
    periodId: "neo-babylonian",
  },
  {
    id: 'fall-of-ur',
    title: 'Fall of Ur',
    startYear: -2004,
    description:
        'The fall of Ur to Elamite forces brought the Third Dynasty of Ur to an end, leading to renewed political fragmentation in southern Mesopotamia.',
    category: 'event',
    periodId: 'ur-iii',
},
{
    id: 'hittite-sack-of-babylon',
    title: 'Hittite Sack of Babylon',
    startYear: -1595,
    description:
        'A Hittite raid on Babylon ended the First Dynasty of Babylon and marked the transition towards the Middle Babylonian period.',
    category: 'event',
    periodId: 'old-babylonian',
},
{
    id: 'end-of-kassite-dynasty',
    title: 'End of the Kassite Dynasty',
    startYear: -1155,
    description:
        'Conflict with Elam brought centuries of Kassite rule in Babylonia to an end.',
    category: 'event',
    periodId: 'kassite',
},
];
