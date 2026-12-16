import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

function Navbar() {
  const { t, i18n } = useTranslation()

  const changeLanguage = (language: string) => {
    i18n.changeLanguage(language)
  }

  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b">
      <Link to="/" className="text-2xl font-bold">
        Open Atlas
      </Link>

      <div className="flex items-center gap-6">
        <Link to="/">{t('navigation.home')}</Link>

        <Link to="/prehistory">
          {t('navigation.prehistory')}
        </Link>

        <div className="flex gap-2">
          <button onClick={() => changeLanguage('en')}>
            EN
          </button>

          <button onClick={() => changeLanguage('es')}>
            ES
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar