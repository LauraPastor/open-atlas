import SubjectCard from '../components/cards/SubjectCard'
import Layout from '../components/layout/Layout'
import { subjects } from '../data/subjects'

export default function HomePage() {
  return (
    <Layout>
      <section className="hero-section">
        <p className="eyebrow">Explore human knowledge</p>
        <h1>Find your way through the ideas that shaped us.</h1>
        <p>
          Browse subjects across history, culture, science and philosophy.
        </p>
      </section>
      <section className="subjects-section" aria-labelledby="subjects-heading">
        <h2 id="subjects-heading">Subjects</h2>
        <div className="subject-grid">
          {subjects.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </section>
    </Layout>
  )
}
