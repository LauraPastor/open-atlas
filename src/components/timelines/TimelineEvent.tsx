import type { HistoricalEvent } from '../../types/historical-event'

type TimelineEventProps = {
  event: HistoricalEvent
}

export default function TimelineEvent({ event }: TimelineEventProps) {
  return (
    <article className="timeline-event">
      <p className="timeline-date">{event.date}</p>
      <h3>{event.title}</h3>
      <p>{event.description}</p>
    </article>
  )
}
