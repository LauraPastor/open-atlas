import { Link } from 'react-router'
import type { TimelineEvent } from '../../../types/timeline'
import { timelineCategories } from '../../../data/timelineCategories'
import { formatHistoricalRange } from '../../../utils/formatHistoricalDate'

interface TimelineDetailsProps {
    event: TimelineEvent
}

function TimelineDetails({ event }: TimelineDetailsProps) {
    const category = timelineCategories[event.category]

    return (
        <article className="border border-line p-6 lg:p-8">

            {/* Category */}

            <span
                className={`inline-block text-xs font-medium
          px-3 py-1 rounded-full ${category.badgeClass}`}
            >
                {category.label}
            </span>

            {/* Title */}

            <h3 className="font-display text-3xl lg:text-4xl mt-5">
                {event.title}
            </h3>

            {/* Historical date */}

            <p className="text-accent font-medium text-sm mt-3">
                {formatHistoricalRange(
                    event.startYear,
                    event.endYear,
                )}
            </p>

            {/* Optional image */}

            {event.image && (
                <div className="aspect-[4/3] overflow-hidden bg-line mt-6">
                    <img
                        src={event.image}
                        alt=""
                        loading="lazy"
                        className="w-full h-full object-cover"
                    />
                </div>
            )}

            {/* Description */}

            <p className="text-muted leading-relaxed mt-6">
                {event.description}
            </p>
            {event.path && (
                <Link
                    to={event.path}
                    className="inline-block text-accent font-medium
      text-sm mt-6 hover:underline"
                >
                    Explore more →
                </Link>
            )}

        </article>
    )
}

export default TimelineDetails