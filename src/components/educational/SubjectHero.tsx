import type { SubjectOverview } from '../../types/subject'

interface SubjectHeroProps {
    overview: SubjectOverview
}

function SubjectHero({ overview }: SubjectHeroProps) {
    return (
        <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 py-12 lg:py-16">

            <div>
                <span className="text-accent text-xs font-semibold uppercase tracking-[0.25em]">
                    {overview.subtitle}
                </span>

                <h1 className="font-display text-5xl md:text-6xl xl:text-7xl mt-5">
                    {overview.title}
                </h1>

                <p className="text-muted text-lg leading-relaxed mt-6 max-w-xl">
                    {overview.description}
                </p>
            </div>

            <div className="aspect-[16/10] overflow-hidden bg-line">
                <img
                    src={overview.image}
                    alt={overview.imageAlt}
                    className="w-full h-full object-cover"
                    fetchPriority="high"
                />
            </div>

        </section>
    )
}

export default SubjectHero