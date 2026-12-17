import { prehistoryOverview } from '../content/prehistory/en/overview'
import { timelineEvents } from '../content/prehistory/en/timeline'

function PrehistoryPage() {
    const sortedEvents = [...timelineEvents].sort(
        (a, b) => a.startYear - b.startYear,
    )

    return (
        <main className="max-w-7xl mx-auto px-6 py-16">

            <h1 className="font-display text-5xl">
                {prehistoryOverview.title}
            </h1>

            <p className="text-muted mt-6 max-w-3xl">
                {prehistoryOverview.description}
            </p>

            <div className="mt-12 space-y-6">
                {sortedEvents.map((event) => (
                    <article
                        key={event.id}
                        className="border-b border-line pb-6"
                    >
                        <span className="text-accent text-sm">
                            {event.startYear}
                        </span>

                        <h2 className="font-display text-2xl mt-2">
                            {event.title}
                        </h2>

                        <p className="text-muted mt-2">
                            {event.description}
                        </p>
                    </article>
                ))}
            </div>

        </main>
    )
}

export default PrehistoryPage