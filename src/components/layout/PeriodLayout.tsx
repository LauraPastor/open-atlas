import type { ReactNode } from 'react'
import type { HistoricalPeriod } from '../../types/historicalPeriod'
import { formatHistoricalRange } from '../../utils/formatHistoricalDate'
import Breadcrumbs from '../common/Breadcrumbs'
import SectionHeading from '../common/SectionHeading'

interface PeriodLayoutProps {
    period: HistoricalPeriod
    subjectTitle: string
    basePath: string
    children?: ReactNode
}

function PeriodLayout({
    period,
    subjectTitle,
    basePath,
    children,
}: PeriodLayoutProps) {
    return (
        <main className="max-w-7xl mx-auto px-6 lg:px-12 py-8">

            <Breadcrumbs
                items={[
                    { label: 'Home', path: '/' },
                    { label: subjectTitle, path: basePath },
                    { label: period.title },
                ]}
            />

            <section className="grid lg:grid-cols-2 gap-12 items-center py-16">
                <div>
                    <span className="text-accent text-sm font-medium">
                        {formatHistoricalRange(
                            period.startYear,
                            period.endYear,
                        )}
                    </span>

                    <h1 className="font-display text-5xl lg:text-7xl mt-4">
                        {period.title}
                    </h1>

                    <p className="text-muted text-lg leading-relaxed mt-6">
                        {period.summary}
                    </p>
                </div>

                {period.image && (
                    <div className="aspect-[16/10] overflow-hidden">
                        <img
                            src={period.image}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}
            </section>

            <section className="border-t border-line py-12">
                <SectionHeading title="Overview" />

                <p className="text-muted text-lg leading-relaxed max-w-3xl">
                    {period.description}
                </p>
            </section>

            <section className="py-12">
                <SectionHeading title="Key Characteristics" />

                <ul className="grid sm:grid-cols-2 gap-4">
                    {period.characteristics.map((characteristic) => (
                        <li
                            key={characteristic}
                            className="border border-line p-5"
                        >
                            <span className="text-accent mr-3">—</span>
                            {characteristic}
                        </li>
                    ))}
                </ul>
            </section>

            <div className="space-y-20 pb-16">
                {children}
            </div>

        </main>
    )
}

export default PeriodLayout