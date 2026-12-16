import { useTranslation } from 'react-i18next'

function PrehistoryPage() {
    const { t } = useTranslation()

    return (
        <main className="max-w-5xl mx-auto px-8 py-16">
            <h1 className="text-4xl font-bold mb-6">
                {t('prehistory.title')}
            </h1>

            <p className="text-lg text-gray-600">
                {t('prehistory.subtitle')}
            </p>
        </main>
    )
}

export default PrehistoryPage