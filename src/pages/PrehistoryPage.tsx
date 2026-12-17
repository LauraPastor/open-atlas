import SubjectLayout from '../components/layout/SubjectLayout'
import SectionHeading from '../components/common/SectionHeading'

import { prehistoryOverview } from '../content/prehistory/en/overview'
import { timelineEvents } from '../content/prehistory/en/timeline'

import { formatHistoricalRange } from '../utils/formatHistoricalDate'

function PrehistoryPage() {
    const sortedEvents = [...timelineEvents].sort(
        (a, b) => a.startYear - b.startYear,
    )

    return (
        <SubjectLayout overview={prehistoryOverview}>

            <section>

                <SectionHeading
                    eyebrow="Through the ages"
                    title="Prehistory Timeline"
                    description="Discover the major periods, developments and discoveries that shaped prehistoric humanity."
                />

                <div className="space-y-6">

                    {sortedEvents.map((event) => (
                        <article
                            key={event.id}
                            className="border-b border-line pb-6"
                        >
                            <span className="text-accent text-sm font-medium">
                                {formatHistoricalRange(
                                    event.startYear,
                                    event.endYear,
                                )}
                            </span>

                            <h3 className="font-display text-2xl mt-2">
                                {event.title}
                            </h3>

                            <p className="text-muted leading-relaxed mt-2">
                                {event.description}
                            </p>

                        </article>
                    ))}

                </div>

            </section>

        </SubjectLayout>
    )
}

export default PrehistoryPage