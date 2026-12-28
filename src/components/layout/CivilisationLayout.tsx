import type { ReactNode } from 'react'
import type { CivilisationDetails } from '../../types/civilisation'
import { formatHistoricalRange } from '../../utils/formatHistoricalDate'
import Breadcrumbs from '../common/Breadcrumbs'
import SectionHeading from '../common/SectionHeading'
import SectionNavigation from '../common/SectionNavigation'
import type { PageSection } from '../../types/section'

interface CivilisationLayoutProps {
    civilisation: CivilisationDetails
    children?: ReactNode
    sections?: PageSection[]
}

function CivilisationLayout({
    civilisation,
    children,
    sections = [],
}: CivilisationLayoutProps) {
    return (
        <main className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
            <Breadcrumbs
                items={[
                    { label: 'Home', path: '/' },
                    {
                        label: 'Ancient Civilisations',
                        path: '/ancient-civilisations',
                    },
                    { label: civilisation.title },
                ]}
            />

            <section className="grid lg:grid-cols-2 gap-10 py-12 items-center">
                <div>
                    <p className="text-sm uppercase tracking-wider text-accent">
                        {civilisation.region}
                    </p>

                    <h1 className="font-display text-5xl mt-4">
                        {civilisation.title}
                    </h1>

                    <p className="text-muted mt-4">
                        {formatHistoricalRange(
                            civilisation.startYear,
                            civilisation.endYear,
                        )}
                    </p>

                    <p className="text-lg leading-relaxed mt-6">
                        {civilisation.summary}
                    </p>
                </div>

                <img
                    src={civilisation.image}
                    alt={civilisation.imageAlt}
                    className="w-full aspect-video object-cover"
                />
            </section>

            <SectionNavigation sections={sections} />

            <div className="space-y-16 pb-16 border-t border-line pt-12">
                <section id="overview" className="scroll-mt-40">
                    <SectionHeading title="Historical Overview" />
                    <p className="text-muted leading-relaxed max-w-3xl">
                        {civilisation.description}
                    </p>
                </section>

                <section id="geography" className="scroll-mt-40">
                    <SectionHeading title="Geographical Context" />
                    <p className="text-muted leading-relaxed max-w-3xl">
                        {civilisation.geography}
                    </p>
                </section>

                <section id="achievements" className="scroll-mt-40">
                    <SectionHeading title="Key Achievements" />

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {civilisation.achievements.map((achievement) => (
                            <div
                                key={achievement}
                                className="border border-line p-5"
                            >
                                {achievement}
                            </div>
                        ))}
                    </div>
                </section>

                {children}

                <section id="legacy" className="scroll-mt-40">
                    <SectionHeading title="Historical Legacy" />
                    <p className="text-muted leading-relaxed max-w-3xl">
                        {civilisation.legacy}
                    </p>
                </section>
            </div>
        </main>
    )
}

export default CivilisationLayout