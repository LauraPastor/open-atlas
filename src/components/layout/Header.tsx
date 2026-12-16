import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { subjects } from '../../data/subjects'

import ExploreMenu from './ExploreMenu'
import LanguageSwitcher from './LanguageSwitcher'

function Header() {
  const { t } = useTranslation()

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 bg-paper border-b border-line"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsMobileMenuOpen(false)
        }
      }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-display text-2xl md:text-3xl tracking-tight"
          >
            Open Atlas
          </Link>

          {/* Header actions */}
          <div className="flex items-center gap-5">
            <nav className="hidden md:flex items-center gap-8">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  isActive
                    ? 'text-accent'
                    : 'hover:text-accent transition-colors'
                }
              >
                {t('navigation.home')}
              </NavLink>

              <ExploreMenu />
            </nav>

            <LanguageSwitcher />

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() =>
                setIsMobileMenuOpen((previous) => !previous)
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={
                isMobileMenuOpen
                  ? t('navigation.closeMenu')
                  : t('navigation.menu')
              }
              className="md:hidden text-2xl cursor-pointer"
            >
              <span aria-hidden="true">
                {isMobileMenuOpen ? '×' : '☰'}
              </span>
            </button>

          </div>
        </div>

        {/* Mobile navigation */}
        <nav
          id="mobile-navigation"
          hidden={!isMobileMenuOpen}
          className="md:hidden border-t border-line py-6 max-h-[70vh] overflow-y-auto"
        >
          <NavLink
            to="/"
            end
            onClick={() => setIsMobileMenuOpen(false)}
            className="block py-3 font-medium"
          >
            {t('navigation.home')}
          </NavLink>

          <p className="text-xs uppercase tracking-widest text-muted mt-5 mb-3">
            {t('navigation.explore')}
          </p>

          {subjects.map((subject) =>
            subject.available ? (
              <NavLink
                key={subject.id}
                to={subject.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-3"
              >
                {t(`subjects.${subject.id}.title`)}
              </NavLink>
            ) : (
              <div
                key={subject.id}
                className="flex justify-between gap-3 py-3 text-muted"
              >
                <span>
                  {t(`subjects.${subject.id}.title`)}
                </span>

                <span className="text-xs">
                  {t('subjects.comingSoon')}
                </span>
              </div>
            )
          )}
        </nav>

      </div>
    </header>
  )
}

export default Header