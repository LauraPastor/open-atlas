import type { TimelineEvent } from "../../../types/timeline";
import { periods } from "./periods";

export const timelineEvents: TimelineEvent[] = [
  ...periods.map(
    (period): TimelineEvent => ({
      id: `timeline-${period.id}`,
      title: period.title,
      startYear: period.startYear,
      endYear: period.endYear,
      description: period.summary,
      category: "period",
      periodId: period.id,
      image: period.image,
      path: `/prehistory/${period.slug}`,
    })
  ),
  {
    id: "earliest-stone-tools",
    title: "Earliest known stone tools",
    startYear: -3300000,
    description:
      "Stone tools discovered at Lomekwi, Kenya, provide evidence of very early stone tool technology.",
    category: "discovery",
    periodId: "period-001",
  },
  {
    id: "emergence-homo-sapiens",
    title: "Emergence of Homo sapiens",
    startYear: -300000,
    description:
      "Early fossil evidence of anatomically modern humans appears in Africa.",
    category: "event",
    periodId: "period-001",
  },
  {
    id: "venus-of-willendorf",
    title: "Venus of Willendorf",
    startYear: -28000,
    description:
      "A small limestone figurine representing one of the best-known examples of Palaeolithic portable art.",
    category: "artefact",
    periodId: "period-001",
    image: "/images/prehistory/venus-of-willendorf.jpg",
  },
  {
    id: "emergence-agriculture",
    title: "Emergence of agriculture",
    startYear: -10000,
    description:
      "Early farming practices begin to develop in parts of Southwest Asia.",
    category: "event",
    periodId: "period-003",
  },
  {
    id: "stonehenge",
    title: "Stonehenge",
    startYear: -3000,
    endYear: -1500,
    description:
      "A prehistoric megalithic monument constructed and modified over many centuries, beginning in the Late Neolithic and continuing into the Early Bronze Age. Its precise purpose remains debated.",
    category: "monument",
    periodId: "period-003",
    image: "/images/prehistory/stonehenge.jpg",
  },
];
