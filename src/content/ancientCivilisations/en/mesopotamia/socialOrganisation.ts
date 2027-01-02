import type { Comparison } from "../../../../types/comparison";

export const mesopotamianSocialOrganisation: Comparison = {
  columns: ["Sumerians", "Akkadians", "Babylonians", "Assyrians"],
  note: "These comparisons describe broad historical patterns. Mesopotamian societies shared many cultural traditions, while political institutions, social structures and individual rights varied across periods, cities and social classes.",
  rows: [
    {
      id: "government",
      aspect: "Government",
      values: [
        "Predominantly independent city-states governed by local rulers",
        "Centralised territorial empire",
        "Monarchy with centralised royal administration",
        "Monarchy that developed an extensive imperial and provincial administration",
      ],
    },
    {
      id: "political-authority",
      aspect: "Political authority",
      values: [
        "Political authority shared and negotiated between rulers, temples and religious institutions",
        "Imperial authority supported by local governors",
        "Royal authority legitimised by the gods",
        "Royal authority closely associated with the god Ashur",
      ],
    },
    {
      id: "social-hierarchy",
      aspect: "Social hierarchy",
      values: [
        "Rulers, priests, officials, merchants, artisans, farmers and enslaved people",
        "Royal elites, administrators, soldiers, workers and enslaved people",
        "Royal elites, free people, dependent people and enslaved people",
        "Royal elites, officials, military personnel, merchants, farmers and enslaved people",
      ],
    },
    {
      id: "economy",
      aspect: "Economy",
      values: [
        "Agriculture, irrigation, craftsmanship and trade",
        "Agriculture, taxation and regional trade",
        "Agriculture, commerce, credit and private property",
        "Agriculture, long-distance trade, taxation and imperial tribute",
      ],
    },
    {
      id: "legal-system",
      aspect: "Legal system",
      values: [
        "Local legal traditions and early written law collections",
        "Royal administration and established local legal customs",
        "Written legal collections, including the Code of Hammurabi",
        "Royal decrees and Assyrian legal collections",
      ],
    },
    {
      id: "women",
      aspect: "Role of women",
      values: [
        "Some women owned property, conducted business and held religious positions",
        "Women participated in economic and religious life, with rights varying by status",
        "Women could own property and enter contracts under certain conditions",
        "Legal restrictions varied by social status and historical period",
      ],
    },
    {
      id: "education",
      aspect: "Education",
      values: [
        "Scribal education and cuneiform writing",
        "Scribal training in Sumerian and Akkadian traditions",
        "Mathematics, literature, astronomy and scribal education",
        "Scribal education, royal archives and scholarly libraries",
      ],
    },
    {
      id: "military",
      aspect: "Military organisation",
      values: [
        "City-state armies and competition between neighbouring cities",
        "Imperial forces supporting territorial expansion",
        "Royal armies supporting territorial control",
        "Highly organised imperial military institutions, especially under the Neo-Assyrian Empire",
      ],
    },
  ],
};
