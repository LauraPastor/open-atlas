import type { Subject } from '../../types/subject'

type SubjectCardProps = {
  subject: Subject
}

export default function SubjectCard({ subject }: SubjectCardProps) {
  return (
    <article className="subject-card">
      <p className="eyebrow">{subject.eyebrow}</p>
      <h2>{subject.title}</h2>
      <p>{subject.description}</p>
      <a href={`#/subject/${subject.id}`}>Explore subject</a>
    </article>
  )
}
