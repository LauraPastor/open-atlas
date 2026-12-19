import type { Hominin } from '../../../types/hominin'
import { calculatePercentage } from '../../../utils/calculatePercentage'
import { formatHistoricalDate } from '../../../utils/formatHistoricalDate'

interface EvolutionTimelineProps {
    species: Hominin[]
}

function EvolutionTimeline({ species }: EvolutionTimelineProps) {
    if (species.length === 0) return null

    const sortedSpecies = [...species].sort(
        (a, b) => a.startYear - b.startYear,
    )

    const earliestYear = Math.min(
        ...species.map((item) => item.startYear),
    )

    const minYear = Math.floor(earliestYear / 1000000) * 1000000
    const maxYear = new Date().getFullYear()

    const ticks = Array.from(
        { length: Math.abs(minYear) / 1000000 + 1 },
        (_, index) => minYear + index * 1000000,
    )

    return (
        <div className="border border-line p-6 overflow-x-auto">
            <div className="min-w-[700px]">

                {/* Time axis */}
                <div className="grid grid-cols-[220px_1fr] gap-6 mb-8">
                    <span className="text-sm text-muted">
                        Species
                    </span>

                    <div className="relative h-8 border-b border-line">
                        {ticks.map((year) => (
                            <span
                                key={year}
                                className="absolute text-xs text-muted"
                                style={{
                                    left: `${calculatePercentage(
                                        year === 0 ? maxYear : year,
                                        minYear,
                                        maxYear,
                                    )}%`,
                                    transform:
                                        year === minYear
                                            ? 'none'
                                            : year === 0
                                                ? 'translateX(-100%)'
                                                : 'translateX(-50%)',
                                }}
                            >
                                {year === 0
                                    ? 'Present'
                                    : `${Math.abs(year) / 1000000}M BCE`}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Species rows */}
                <div>
                    {sortedSpecies.map((item) => {
                        const endYear = item.endYear ?? maxYear

                        const left = calculatePercentage(
                            item.startYear,
                            minYear,
                            maxYear,
                        )

                        const width = calculatePercentage(
                            endYear,
                            minYear,
                            maxYear,
                        ) - left

                        const dateRange = `${formatHistoricalDate(
                            item.startYear,
                        )} – ${item.endYear === null
                            ? 'Present'
                            : formatHistoricalDate(item.endYear)
                            }`

                        return (
                            <div
                                key={item.id}
                                className="grid grid-cols-[220px_1fr]
                                    gap-6 items-center"
                            >
                                <div>
                                    <p className="font-display italic">
                                        {item.name}
                                    </p>

                                    <p className="text-xs text-muted mt-1">
                                        {dateRange}
                                    </p>
                                </div>

                                <div className="relative h-16 flex items-center bg-line/30">
                                    {/* Vertical grid lines */}
                                    {ticks.map((year) => (
                                        <div
                                            key={year}
                                            aria-hidden="true"
                                            className="absolute h-full border-l border-line"
                                            style={{
                                                left: `${calculatePercentage(
                                                    year === 0 ? maxYear : year,
                                                    minYear,
                                                    maxYear,
                                                )}%`,
                                            }}
                                        />
                                    ))}
                                    <div
                                        title={`${item.name}: ${dateRange}`}
                                        aria-hidden="true"
                                        className={`absolute h-7 rounded-sm
                                            ${item.endYear === null
                                                ? 'bg-emerald-700'
                                                : 'bg-accent'
                                            }`}
                                        style={{
                                            left: `${left}%`,
                                            width: `${width}%`,
                                        }}
                                    />
                                </div>
                            </div>
                        )
                    })}
                </div>

            </div>

            {/* Legend */}
            <div className="flex flex-wrap gap-6 mt-10 text-xs text-muted">
                <span className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-accent rounded-sm" />
                    Extinct species
                </span>

                <span className="flex items-center gap-2">
                    <span className="w-3 h-3 bg-emerald-700 rounded-sm" />
                    Extant species
                </span>
            </div>
        </div>
    )
}

export default EvolutionTimeline