import type { HistoricalEvent } from '../../types/historical-event'
import TimelineEvent from './TimelineEvent'

type TimelineProps = {
  events: HistoricalEvent[]
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <section className="timeline" aria-label="Subject timeline">
      {events.map((event) => (
        <TimelineEvent key={event.id} event={event} />
      ))}
    </section>
  )
}
