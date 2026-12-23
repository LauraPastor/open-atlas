import type { CivilisationPeriod } from '../../../types/civilisationPeriod'
import type { TimelineRange } from '../../../types/rangeTimeline'
import { formatHistoricalRange } from '../../../utils/formatHistoricalDate'
import RangeTimeline from '../timeline/RangeTimeline'

interface CivilisationPeriodsProps {
    periods: CivilisationPeriod[]
}

function CivilisationPeriods({ periods }: CivilisationPeriodsProps) {
    const ranges: TimelineRange[] = periods.map((period) => ({
        id: period.id,
        title: period.title,
        startYear: period.startYear,
        endYear: period.endYear,
    }))
    const sortedPeriods = [...periods].sort(
        (a, b) => a.startYear - b.startYear,
    )

    return (
        <div className="space-y-6">
            <RangeTimeline ranges={ranges} interval={500} label="Period" />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedPeriods.map((period) => (
                    <article
                        key={period.id}
                        className="border border-line p-6"
                    >
                        <span className="text-accent text-sm font-medium">
                            {formatHistoricalRange(
                                period.startYear,
                                period.endYear,
                            )}
                        </span>

                        <h3 className="font-display text-2xl mt-3">
                            {period.title}
                        </h3>

                        <p className="text-muted leading-relaxed mt-3">
                            {period.description}
                        </p>

                        <ul className="list-disc list-inside text-muted space-y-1 mt-4">
                            {period.characteristics.map((characteristic) => (
                                <li key={`${period.id}-${characteristic}`}>
                                    {characteristic}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </div>
    )
}

export default CivilisationPeriods