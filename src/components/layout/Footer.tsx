import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { subjects } from '../../data/subjects'

function Footer() {
  const { t } = useTranslation()

  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-line">

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="font-display text-3xl"
            >
              Open Atlas
            </Link>

            <p className="text-muted leading-relaxed mt-4 max-w-xs">
              {t('footer.description')}
            </p>
          </div>

          {/* Subjects */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest mb-5">
              {t('navigation.explore')}
            </h2>

            <ul className="space-y-3">
              {subjects.map((subject) => (
                <li key={subject.id}>
                  {subject.available ? (
                    <Link
                      to={subject.path}
                      className="hover:text-accent transition-colors"
                    >
                      {t(`subjects.${subject.id}.title`)}
                    </Link>
                  ) : (
                    <span className="text-muted">
                      {t(`subjects.${subject.id}.title`)}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Mission */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-widest mb-5">
              {t('footer.missionTitle')}
            </h2>

            <p className="text-muted leading-relaxed max-w-xs">
              {t('footer.mission')}
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-line mt-12 pt-6 flex flex-col sm:flex-row justify-between gap-4 text-sm text-muted">

          <p>© {currentYear} Open Atlas</p>

          <p>{t('footer.tagline')}</p>

        </div>

      </div>

    </footer>
  )
}

export default Footer