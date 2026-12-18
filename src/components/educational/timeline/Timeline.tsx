import { useState } from 'react'

import type {
    TimelineEvent,
    TimelineFilter,
} from '../../../types/timeline'

import TimelineFilters from './TimelineFilters'
import TimelineItem from './TimelineItem'
import TimelineDetails from './TimelineDetails'

interface TimelineProps {
    events: TimelineEvent[]
}

function Timeline({ events }: TimelineProps) {
    const [activeFilter, setActiveFilter] =
        useState<TimelineFilter>('all')

    const [selectedEventId, setSelectedEventId] =
        useState<string | null>(null)

    // Sort events chronologically

    const sortedEvents = [...events].sort(
        (a, b) => a.startYear - b.startYear,
    )

    // Extract available categories

    const categories = [
        ...new Set(sortedEvents.map((event) => event.category)),
    ]

    // Filter events

    const filteredEvents =
        activeFilter === 'all'
            ? sortedEvents
            : sortedEvents.filter(
                (event) => event.category === activeFilter,
            )

    // Find the selected event

    const selectedEvent =
        filteredEvents.find(
            (event) => event.id === selectedEventId,
        ) ??
        filteredEvents[0] ??
        null

    // Handle filter changes

    function handleFilterChange(filter: TimelineFilter) {
        setActiveFilter(filter)
        setSelectedEventId(null)
    }

    return (
        <div className="mb-12">

            <TimelineFilters
                categories={categories}
                activeFilter={activeFilter}
                onFilterChange={handleFilterChange}
            />

            <p className="text-muted text-sm mt-4" aria-live="polite">
                Showing {filteredEvents.length} of {events.length}{' '}
                {events.length === 1 ? 'entry' : 'entries'}.
            </p>

            <div className="grid grid-cols-1
        lg:grid-cols-[1fr_1fr] gap-12 mt-10">

                {/* Chronological entries */}

                <div>

                    {filteredEvents.length > 0 ? (
                        <ol className="relative border-l border-line ml-2">

                            {filteredEvents.map((event) => (
                                <TimelineItem
                                    key={event.id}
                                    event={event}
                                    isSelected={selectedEvent?.id === event.id}
                                    onSelect={setSelectedEventId}
                                />
                            ))}

                        </ol>
                    ) : (
                        <p className="text-muted">
                            No timeline entries available.
                        </p>
                    )}

                </div>

                {/* Desktop detail panel */}

                <div className="hidden lg:block">

                    {selectedEvent && (
                        <div className="sticky top-28">
                            <TimelineDetails event={selectedEvent} />
                        </div>
                    )}

                </div>

            </div>

        </div>
    )
}

export default Timeline