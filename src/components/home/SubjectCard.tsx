import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import type { Subject } from '../../types/subject'

interface SubjectCardProps {
  subject: Subject
}

function SubjectCard({ subject }: SubjectCardProps) {
  const { t } = useTranslation()

  const title = t(`subjects.${subject.id}.title`)
  const description = t(`subjects.${subject.id}.description`)

  return (
    <article className="group border-b border-line pb-6">

      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-line">
        <Link to={subject.available ? subject.path : '#'} className="absolute inset-0">
          <img
            src={subject.image}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        {!subject.available && (
          <span className="absolute top-4 right-4 bg-paper text-ink text-xs px-3 py-2">
            {t('subjects.comingSoon')}
          </span>
        )}

      </div>

      {/* Content */}
      <div className="pt-6">

        <h3 className="font-display text-2xl md:text-3xl">
          {title}
        </h3>

        <p className="text-muted leading-relaxed mt-3">
          {description}
        </p>

        {subject.available && (
          <Link
            to={subject.path}
            className="inline-flex items-center gap-3 text-accent font-medium mt-5 hover:underline"
          >
            {t('subjects.explore')}
            <span aria-hidden="true">→</span>
          </Link>
        )}

      </div>

    </article>
  )
}

export default SubjectCard