import type {
    TimelineCategory,
    TimelineFilter,
} from '../../../types/timeline'

import { timelineCategories } from '../../../data/timelineCategories'

interface TimelineFiltersProps {
    categories: TimelineCategory[]
    activeFilter: TimelineFilter
    onFilterChange: (filter: TimelineFilter) => void
}

function TimelineFilters({
    categories,
    activeFilter,
    onFilterChange,
}: TimelineFiltersProps) {
    const filters: TimelineFilter[] = ['all', ...categories]

    return (
        <div
            role="group"
            aria-label="Filter timeline by category"
            className="flex flex-wrap gap-2"
        >
            {filters.map((filter) => {
                const isActive = activeFilter === filter

                const label =
                    filter === 'all'
                        ? 'All'
                        : timelineCategories[filter].pluralLabel

                return (
                    <button
                        key={filter}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => onFilterChange(filter)}
                        className={`px-4 py-2 text-sm border rounded-full
              cursor-pointer transition-colors ${isActive
                                ? 'bg-ink text-paper border-ink'
                                : 'border-line text-muted hover:text-ink hover:border-ink'
                            }`}
                    >
                        {label}
                    </button>
                )
            })}
        </div>
    )
}

export default TimelineFilters