import { useTranslation } from 'react-i18next'

function Hero() {
    const { t } = useTranslation()

    return (
        <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-24">

            <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">

                {/* Text content */}
                <div>

                    <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
                        {t('home.hero.eyebrow')}
                    </span>

                    <h1 className="font-display text-5xl md:text-6xl xl:text-7xl leading-[1.15] mt-6">
                        {t('home.hero.title')}
                    </h1>

                    <p className="text-muted text-lg leading-relaxed max-w-lg mt-6">
                        {t('home.hero.description')}
                    </p>

                    <a
                        href="#subjects"
                        className="inline-flex items-center gap-4 bg-ink text-paper px-7 py-4 mt-8 hover:bg-accent transition-colors duration-300"
                    >
                        {t('home.hero.cta')}

                        <span aria-hidden="true">→</span>
                    </a>

                </div>

                {/* Hero image */}
                <figure>
                    <div className="aspect-[4/5] overflow-hidden">
                        <img
                            src="/images/hero.jpg"
                            alt={t('home.hero.imageAlt')}
                            className="w-full h-full object-cover"
                            fetchPriority="high"
                        />
                    </div>

                    <figcaption className="text-muted text-xs mt-3">
                        {t('home.hero.imageCaption')}
                    </figcaption>
                </figure>

            </div>

        </section>
    )
}

export default Hero