import type { TimelineEvent } from "../types/timeline";
import type { CivilisationPeriod } from "../types/civilisationPeriod";

export function validateTimelineEvents(
  events: TimelineEvent[],
  periods: CivilisationPeriod[]
): TimelineEvent[] {
  //Events without a periodId should be considered valid.
  return events.filter(
    (event) =>
      event.periodId !== undefined &&
      !periods.some((period) => period.id === event.periodId)
  );
}
