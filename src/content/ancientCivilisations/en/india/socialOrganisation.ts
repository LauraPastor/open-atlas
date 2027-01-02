import type { Comparison } from "../../../../types/comparison";

export const indianSocialOrganisation: Comparison = {
  columns: ["Harappan", "Vedic", "Mauryan", "Gupta"],
  note: "This comparison presents broad historical patterns. Social institutions varied considerably across regions and communities. Knowledge of Harappan society remains limited by the undeciphered Indus script.",
  rows: [
    {
      id: "government",
      aspect: "Government",
      values: [
        "Political organisation remains uncertain",
        "Tribal chiefdoms evolving into kingdoms",
        "Imperial monarchy with provincial administration",
        "Imperial monarchy with regional rulers and subordinate kingdoms",
      ],
    },
    {
      id: "political-authority",
      aspect: "Political Authority",
      values: [
        "Evidence of coordinated urban administration, but rulers remain unidentified",
        "Tribal chiefs, kings and assemblies",
        "Emperor, officials and provincial governors",
        "Emperor, regional elites and local authorities",
      ],
    },
    {
      id: "social-hierarchy",
      aspect: "Social Hierarchy",
      values: [
        "Evidence of social differentiation, but precise hierarchy remains unknown",
        "Gradual development of the fourfold varna framework",
        "Social divisions shaped by varna, occupation and status",
        "Increasingly elaborate social distinctions involving varna and jati",
      ],
    },
    {
      id: "economy",
      aspect: "Economy",
      values: [
        "Agriculture, specialised craftsmanship and long-distance trade",
        "Pastoralism, agriculture and expanding regional exchange",
        "Agriculture, taxation, craftsmanship and extensive commerce",
        "Agriculture, merchant networks, guilds and land grants",
      ],
    },
    {
      id: "religion",
      aspect: "Religion",
      values: [
        "Ritual practices inferred from archaeological evidence",
        "Vedic deities, sacrifices and emerging philosophical traditions",
        "Brahmanical traditions, Buddhism, Jainism and other religious movements",
        "Growing prominence of Hindu devotional traditions alongside Buddhism and Jainism",
      ],
    },
    {
      id: "legal-system",
      aspect: "Law and Governance",
      values: [
        "No deciphered legal records survive",
        "Customary practices and developing concepts of dharma",
        "Royal administration, judicial institutions and imperial edicts",
        "Royal authority, Dharmaśāstra traditions and local customs",
      ],
    },
    {
      id: "women",
      aspect: "Position of Women",
      values: [
        "Social and legal status cannot be confidently reconstructed",
        "Roles varied, with evidence of female participation in religious and intellectual life",
        "Roles and rights varied according to social status and community",
        "Patriarchal norms remained influential, although experiences varied across communities",
      ],
    },
    {
      id: "education",
      aspect: "Education and Knowledge",
      values: [
        "Specialised technical knowledge and an undeciphered script",
        "Oral transmission of religious and philosophical knowledge",
        "Scholarly traditions, religious communities and centres of learning",
        "Flourishing literature, mathematics, astronomy and religious scholarship",
      ],
    },
    {
      id: "military",
      aspect: "Military Organisation",
      values: [
        "Limited archaeological evidence of organised warfare",
        "Warrior elites and tribal military forces",
        "Large imperial armies, cavalry and war elephants",
        "Royal armies and military support from subordinate rulers",
      ],
    },
  ],
};
