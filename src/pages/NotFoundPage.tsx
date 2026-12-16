import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

function NotFoundPage() {
  const { t } = useTranslation()

  return (
    <main className="max-w-7xl mx-auto px-6 lg:px-12 py-24 md:py-32 text-center">

      <span className="text-accent font-display text-8xl md:text-9xl">
        404
      </span>

      <h1 className="font-display text-4xl md:text-5xl mt-6">
        {t('notFound.title')}
      </h1>

      <p className="text-muted text-lg max-w-lg mx-auto mt-6">
        {t('notFound.description')}
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-3 bg-ink text-paper px-7 py-4 mt-8 hover:bg-accent transition-colors"
      >
        <span aria-hidden="true">←</span>

        {t('notFound.backHome')}
      </Link>

    </main>
  )
}

export default NotFoundPage