import type { TimelineRange } from '../../../types/rangeTimeline'
import { calculatePercentage } from '../../../utils/calculatePercentage'
import {
    formatHistoricalDate,
    formatHistoricalRange,
} from '../../../utils/formatHistoricalDate'

interface RangeTimelineProps {
    ranges: TimelineRange[]
    interval?: number
    label?: string
}

function RangeTimeline({
    ranges,
    interval = 500,
    label = 'Period',
}: RangeTimelineProps) {
    if (ranges.length === 0) return null

    const sortedRanges = [...ranges].sort(
        (a, b) => a.startYear - b.startYear,
    )

    const earliestYear = Math.min(
        ...ranges.map((range) => range.startYear),
    )

    const latestYear = Math.max(
        ...ranges.map((range) => range.endYear),
    )

    const minYear = Math.floor(earliestYear / interval) * interval
    const maxYear = Math.ceil(latestYear / interval) * interval

    const ticks = Array.from(
        { length: (maxYear - minYear) / interval + 1 },
        (_, index) => minYear + index * interval,
    )

    return (
        <div className="border border-line p-6 overflow-x-auto">
            <div className="min-w-[900px]">
                <div className="grid grid-cols-[220px_1fr] gap-6 mb-8">
                    <span className="text-sm text-muted">
                        {label}
                    </span>

                    <div className="relative h-8 border-b border-line">
                        {ticks.map((year) => (
                            <span
                                key={year}
                                className="absolute text-xs text-muted whitespace-nowrap"
                                style={{
                                    left: `${calculatePercentage(
                                        year,
                                        minYear,
                                        maxYear,
                                    )}%`,
                                    transform:
                                        year === minYear
                                            ? 'none'
                                            : year === maxYear
                                                ? 'translateX(-100%)'
                                                : 'translateX(-50%)',
                                }}
                            >
                                {year === 0
                                    ? 'BCE / CE'
                                    : formatHistoricalDate(year)}
                            </span>
                        ))}
                    </div>
                </div>

                {sortedRanges.map((range) => {
                    const left = calculatePercentage(
                        range.startYear,
                        minYear,
                        maxYear,
                    )

                    const width =
                        calculatePercentage(
                            range.endYear,
                            minYear,
                            maxYear,
                        ) - left

                    const dateRange = formatHistoricalRange(
                        range.startYear,
                        range.endYear,
                    )

                    return (
                        <div
                            key={range.id}
                            className="grid grid-cols-[220px_1fr] gap-6 items-center"
                        >
                            <div>
                                <p className="font-display">
                                    {range.title}
                                </p>
                                <p className="text-xs text-muted mt-1">
                                    {dateRange}
                                </p>
                            </div>

                            <div className="relative h-16 flex items-center bg-line/30">
                                {ticks.map((year) => (
                                    <div
                                        key={year}
                                        aria-hidden="true"
                                        className="absolute h-full border-l border-line"
                                        style={{
                                            left: `${calculatePercentage(
                                                year,
                                                minYear,
                                                maxYear,
                                            )}%`,
                                        }}
                                    />
                                ))}

                                <div
                                    title={`${range.title}: ${dateRange}`}
                                    aria-hidden="true"
                                    className={`absolute h-7 rounded-sm ${range.color ?? 'bg-accent'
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
    )
}

export default RangeTimeline