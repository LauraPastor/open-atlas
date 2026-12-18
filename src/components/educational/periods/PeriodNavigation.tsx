import { Link } from 'react-router'
import type { HistoricalPeriod } from '../../../types/historicalPeriod'

interface PeriodNavigationProps {
    periods: HistoricalPeriod[]
    currentPeriodId: string
    basePath: string
    subjectTitle: string
}

function PeriodNavigation({
    periods,
    currentPeriodId,
    basePath,
    subjectTitle,
}: PeriodNavigationProps) {
    const sortedPeriods = [...periods].sort(
        (a, b) => a.startYear - b.startYear,
    )

    const currentIndex = sortedPeriods.findIndex(
        (period) => period.id === currentPeriodId,
    )

    if (currentIndex === -1) return null

    const previousPeriod = sortedPeriods[currentIndex - 1]
    const nextPeriod = sortedPeriods[currentIndex + 1]

    return (
        <nav
            aria-label="Historical period navigation"
            className="border-t border-line pt-10"
        >
            <div className="grid grid-cols-2 gap-6">

                <div>
                    {previousPeriod && (
                        <Link
                            to={`${basePath}/${previousPeriod.slug}`}
                            className="group block"
                        >
                            <span className="text-sm text-muted">
                                ← Previous period
                            </span>

                            <h3 className="font-display text-xl md:text-2xl mt-2 group-hover:text-accent transition-colors">
                                {previousPeriod.title}
                            </h3>
                        </Link>
                    )}
                </div>

                <div className="text-right">
                    {nextPeriod && (
                        <Link
                            to={`${basePath}/${nextPeriod.slug}`}
                            className="group block"
                        >
                            <span className="text-sm text-muted">
                                Next period →
                            </span>

                            <h3 className="font-display text-xl md:text-2xl mt-2 group-hover:text-accent transition-colors">
                                {nextPeriod.title}
                            </h3>
                        </Link>
                    )}
                </div>

            </div>

            <div className="text-center mt-12">
                <Link
                    to={basePath}
                    className="inline-flex items-center gap-2
                        border border-line px-6 py-3 text-sm
                        hover:border-accent hover:text-accent
                        transition-colors"
                >
                    ← Back to {subjectTitle}
                </Link>
            </div>
        </nav>
    )
}

export default PeriodNavigation