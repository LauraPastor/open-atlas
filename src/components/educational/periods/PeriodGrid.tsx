import type { HistoricalPeriod } from '../../../types/historicalPeriod'
import PeriodCard from './PeriodCard'

interface PeriodGridProps {
    periods: HistoricalPeriod[]
    basePath: string
}

function PeriodGrid({ periods, basePath }: PeriodGridProps) {
    // Sort periods chronologically
    const sortedPeriods = [...periods].sort(
        (a, b) => a.startYear - b.startYear,
    )
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2
      lg:grid-cols-4 gap-6">
            {sortedPeriods.map((period) => (
                <PeriodCard
                    key={period.id}
                    period={period}
                    basePath={basePath}
                />
            ))}
        </div>
    )
}

export default PeriodGrid