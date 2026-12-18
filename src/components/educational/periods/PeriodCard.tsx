import { Link } from 'react-router'
import type { HistoricalPeriod } from '../../../types/historicalPeriod'
import { formatHistoricalRange } from '../../../utils/formatHistoricalDate'

interface PeriodCardProps {
    period: HistoricalPeriod
    basePath: string
}

function PeriodCard({ period, basePath }: PeriodCardProps) {
    return (
        <Link
            to={`${basePath}/${period.slug}`}
            className="group block border border-line overflow-hidden
        hover:border-accent transition-colors"
        >
            {period.image && (
                <div className="aspect-video overflow-hidden bg-line">
                    <img
                        src={period.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover
              transition-transform duration-500
              group-hover:scale-105"
                    />
                </div>
            )}

            <div className="p-6">
                <span className="text-accent text-sm font-medium">
                    {formatHistoricalRange(
                        period.startYear,
                        period.endYear
                    )}
                </span>

                <h3 className="font-display text-2xl mt-3">
                    {period.title}
                </h3>

                <p className="text-muted leading-relaxed mt-3">
                    {period.summary}
                </p>

                <span className="inline-block text-accent text-sm font-medium mt-6">
                    Explore period →
                </span>
            </div>
        </Link>
    )
}

export default PeriodCard