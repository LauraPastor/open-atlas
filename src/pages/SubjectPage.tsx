import Layout from '../components/layout/Layout'
import Timeline from '../components/timelines/Timeline'
import type { HistoricalEvent } from '../types/historical-event'
import type { Subject } from '../types/subject'

type SubjectPageProps = {
  subject: Subject
  events: HistoricalEvent[]
}

export default function SubjectPage({ subject, events }: SubjectPageProps) {
  return (
    <Layout>
      <section className="subject-header">
        <p className="eyebrow">{subject.eyebrow}</p>
        <h1>{subject.title}</h1>
        <p>{subject.description}</p>
      </section>
      {events.length > 0 ? (
        <Timeline events={events} />
      ) : (
        <p className="empty-state">A timeline for this subject is coming soon.</p>
      )}
    </Layout>
  )
}
