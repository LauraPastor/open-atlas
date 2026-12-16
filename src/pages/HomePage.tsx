import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

function HomePage() {
  const { t } = useTranslation()

  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-5xl font-bold mb-6">
        {t('home.title')}
      </h1>

      <p className="text-xl text-gray-600 mb-8">
        {t('home.subtitle')}
      </p>

      <Link
        to="/prehistory"
        className="bg-slate-900 text-white px-6 py-3 rounded-lg hover:bg-slate-700 transition"
      >
        {t('home.explore')}
      </Link>
    </main>
  )
}

export default HomePage