import type { Comparison } from "../../../types/comparison";

export const neolithicRevolution: Comparison = {
  columns: ["Hunter-gatherer societies", "Agricultural societies"],
  rows: [
    {
      id: "food",
      aspect: "Food production",
      values: [
        "Hunting, fishing and gathering wild plants",
        "Cultivation of crops and animal domestication",
      ],
    },
    {
      id: "settlements",
      aspect: "Settlements",
      values: [
        "Often mobile or seasonal settlements",
        "Increasingly permanent villages",
      ],
    },
    {
      id: "population",
      aspect: "Population",
      values: [
        "Generally smaller, dispersed communities",
        "Larger and increasingly dense populations",
      ],
    },
    {
      id: "technology",
      aspect: "Technology",
      values: [
        "Stone tools, hunting equipment and gathering tools",
        "Farming implements, pottery and storage facilities",
      ],
    },
    {
      id: "economy",
      aspect: "Economy",
      values: [
        "Direct acquisition of natural resources",
        "Food production, surplus storage and exchange",
      ],
    },
    {
      id: "social-organisation",
      aspect: "Social organisation",
      values: [
        "Often relatively egalitarian communities",
        "Increasing specialisation and potential social stratification",
      ],
    },
    {
      id: "health-and-nutrition",
      aspect: "Health and nutrition",
      values: [
        "Often varied diets based on seasonal and locally available resources",
        "Greater reliance on cultivated crops, sometimes leading to nutritional deficiencies and increased exposure to infectious diseases",
      ],
    },
  ],
};
