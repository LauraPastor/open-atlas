import type { TimelineEvent } from '../../../types/timeline'

import { timelineCategories } from '../../../data/timelineCategories'

import { formatHistoricalRange } from '../../../utils/formatHistoricalDate'

import TimelineDetails from './TimelineDetails'

interface TimelineItemProps {
    event: TimelineEvent
    isSelected: boolean
    onSelect: (id: string) => void
}

function TimelineItem({
    event,
    isSelected,
    onSelect,
}: TimelineItemProps) {
    const category = timelineCategories[event.category]

    return (
        <li className="relative pl-8 pb-6 last:pb-0">

            {/* Timeline marker */}

            <span
                aria-hidden="true"
                className={`absolute left-0 top-5
          -translate-x-1/2 rounded-full
          w-3 h-3 ring-4 ring-paper
          transition-transform ${category.markerClass}
          ${isSelected ? 'scale-150' : ''}`}
            />

            {/* Selectable timeline entry */}

            <button
                type="button"
                onClick={() => onSelect(event.id)}
                aria-pressed={isSelected}
                className={`w-full text-left p-4 border
          cursor-pointer transition-colors ${isSelected
                        ? 'border-accent bg-white/60'
                        : 'border-transparent hover:border-line'
                    }`}
            >

                <span className="text-accent text-sm font-medium">
                    {formatHistoricalRange(
                        event.startYear,
                        event.endYear,
                    )}
                </span>

                <h3 className="font-display text-xl md:text-2xl mt-2">
                    {event.title}
                </h3>

                <span
                    className={`inline-block text-xs mt-3
            px-2 py-1 rounded-full ${category.badgeClass}`}
                >
                    {category.label}
                </span>

            </button>

            {/* Mobile event details */}

            {isSelected && (
                <div className="lg:hidden mt-4">
                    <TimelineDetails event={event} />
                </div>
            )}

        </li>
    )
}

export default TimelineItem