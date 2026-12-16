import { useTranslation } from 'react-i18next'

function LanguageSwitcher() {
    const { i18n } = useTranslation()

    const languages = ['en', 'es']

    return (
        <div className="flex items-center gap-2">
            {languages.map((language) => (
                <button
                    key={language}
                    type="button"
                    onClick={() => i18n.changeLanguage(language)}
                    aria-pressed={i18n.resolvedLanguage === language}
                    aria-label={language === 'en' ? 'English' : 'Español'}
                    className={`text-xs font-medium uppercase cursor-pointer transition-colors ${i18n.resolvedLanguage === language
                            ? 'text-accent'
                            : 'text-muted hover:text-ink'
                        }`}
                >
                    {language}
                </button>
            ))}
        </div>
    )
}

export default LanguageSwitcher