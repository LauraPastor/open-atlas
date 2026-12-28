import type { Mythology } from "../../../../types/mythology";

export const mesopotamianMythology: Mythology = {
  beliefs:
    "Mesopotamian societies practised polytheistic religions in which gods were associated with natural forces, cities and aspects of human life. Temples served as religious, economic and administrative centres. People performed rituals, prayers and offerings to maintain favourable relationships with the gods. The afterlife was generally imagined as a shadowy underworld, although beliefs varied across periods and traditions.",

  deities: [
    {
      id: "an",
      name: "An",
      alternativeNames: ["Anu"],
      domain: "Sky and divine authority",
      description:
        "One of the highest-ranking gods in the Mesopotamian pantheon, associated with the heavens and divine authority.",
      symbols: ["Horned crown"],
    },
    {
      id: "enlil",
      name: "Enlil",
      domain: "Wind, atmosphere and authority",
      description:
        "A powerful deity associated with cosmic order, kingship and the determination of destinies. His principal cult centre was Nippur.",
      symbols: ["Horned crown"],
    },
    {
      id: "enki",
      name: "Enki",
      alternativeNames: ["Ea"],
      domain: "Wisdom, freshwater and creation",
      description:
        "A deity associated with knowledge, craftsmanship, magic and the subterranean freshwater realm. He frequently appears as a protector of humanity in mythology.",
      symbols: ["Flowing water", "Goat-fish"],
    },
    {
      id: "inanna",
      name: "Inanna",
      alternativeNames: ["Ishtar"],
      domain: "Love, sexuality, warfare and political power",
      description:
        "One of the most prominent Mesopotamian goddesses, associated with both sexuality and warfare. Her worship was particularly important in Uruk.",
      symbols: ["Eight-pointed star", "Lion"],
    },
    {
      id: "nanna",
      name: "Nanna",
      alternativeNames: ["Sin", "Suen"],
      domain: "Moon",
      description:
        "The moon god, whose principal cult centres included Ur and Harran. He was associated with lunar cycles and the measurement of time.",
      symbols: ["Crescent moon"],
    },
    {
      id: "utu",
      name: "Utu",
      alternativeNames: ["Shamash"],
      domain: "Sun, justice and truth",
      description:
        "The sun god associated with justice and truth. He was believed to observe human actions and uphold fairness.",
      symbols: ["Solar disk", "Saw"],
    },
    {
      id: "marduk",
      name: "Marduk",
      domain: "Creation and divine kingship",
      description:
        "The patron god of Babylon who rose to prominence alongside the political importance of the city. In Babylonian mythology, he establishes cosmic order.",
      symbols: ["Mušḫuššu dragon", "Spade"],
    },
    {
      id: "ashur",
      name: "Ashur",
      domain: "Assyrian kingship and imperial authority",
      description:
        "The principal god of Assyria, closely associated with the Assyrian state, royal authority and imperial ideology.",
      symbols: ["Winged disk (often associated)"],
    },
    {
      id: "ereshkigal",
      name: "Ereshkigal",
      domain: "Underworld",
      description:
        "The goddess who ruled the underworld, the realm of the dead. She plays a central role in the myth of Inanna’s descent.",
      symbols: [],
    },
    {
      id: "tiamat",
      name: "Tiamat",
      domain: "Primordial saltwater",
      description:
        "A primordial divine figure in the Babylonian creation epic, representing the saltwater from which the earliest generations of gods emerge.",
      symbols: [],
    },
  ],

  myths: [
    {
      id: "epic-of-gilgamesh",
      title: "The Epic of Gilgamesh",
      summary:
        "Gilgamesh, king of Uruk, embarks on extraordinary adventures with his companion Enkidu. Following Enkidu’s death, he searches for immortality but ultimately confronts the limitations of human existence.",
      significance:
        "One of the most important surviving works of ancient literature, exploring friendship, mortality, kingship and the meaning of life.",
      relatedDeityIds: ["inanna", "utu"],
    },
    {
      id: "enuma-elish",
      title: "Enuma Elish",
      summary:
        "The Babylonian creation epic describes the emergence of the gods and Marduk’s victory over Tiamat, followed by the establishment of cosmic order and the creation of humanity.",
      significance:
        "Explains the organisation of the cosmos while establishing the religious supremacy of Marduk and Babylon.",
      relatedDeityIds: ["marduk", "tiamat", "enki"],
    },
    {
      id: "inanna-descent",
      title: "Inanna’s Descent into the Underworld",
      summary:
        "Inanna journeys into the underworld ruled by her sister Ereshkigal. Stripped of her divine powers, she dies and is eventually restored to life through divine intervention.",
      significance:
        "Explores death, divine power, transformation and the relationship between the living and the underworld.",
      relatedDeityIds: ["inanna", "ereshkigal", "enki"],
    },
    {
      id: "atrahasis",
      title: "The Epic of Atrahasis",
      summary:
        "The gods create humanity to perform labour. When the growing human population disturbs the gods, they send a devastating flood, but Enki helps Atrahasis survive.",
      significance:
        "Explores humanity’s origins, divine authority and mortality, and contains an important ancient flood narrative.",
      relatedDeityIds: ["enki", "enlil"],
    },
  ],
};
