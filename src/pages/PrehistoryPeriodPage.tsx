import { useParams } from 'react-router'

import PeriodLayout from '../components/layout/PeriodLayout'
import SectionHeading from '../components/common/SectionHeading'
import Timeline from '../components/educational/timeline/Timeline'

import { periods } from '../content/prehistory/en/periods'
import { timelineEvents } from '../content/prehistory/en/timeline'

import PeriodNavigation from '../components/educational/periods/PeriodNavigation'

import ArtefactGallery from '../components/educational/artefacts/ArtefactGallery'
import { artefacts } from '../content/prehistory/en/artefacts'

import NotFoundPage from './NotFoundPage'

function PrehistoryPeriodPage() {
    const { periodSlug } = useParams()

    const period = periods.find(
        (period) => period.slug === periodSlug,
    )

    if (!period) {
        return <NotFoundPage />
    }

    const relatedEvents = timelineEvents.filter(
        (event) =>
            event.periodId === period.id &&
            event.category !== 'period',
    )

    const relatedArtefacts = artefacts.filter(
        (artefact) => artefact.periodId === period.id,
    )

    return (
        <PeriodLayout
            period={period}
            subjectTitle="Prehistory"
            basePath="/prehistory"
        >
            {relatedEvents.length > 0 && (
                <section>
                    <SectionHeading
                        eyebrow="Through the ages"
                        title="Key Historical Developments"
                        description={`Explore significant developments associated with the ${period.title}.`}
                    />

                    <Timeline events={relatedEvents} />
                </section>
            )}
            {relatedArtefacts.length > 0 && (
                <section>
                    <SectionHeading
                        eyebrow="Material culture"
                        title="Artefacts"
                        description={`Discover archaeological objects associated with the ${period.title}.`}
                    />

                    <ArtefactGallery artefacts={relatedArtefacts} />
                </section>
            )}
            <PeriodNavigation
                periods={periods}
                currentPeriodId={period.id}
                basePath="/prehistory"
                subjectTitle="Prehistory"
            />
        </PeriodLayout>
    )
}

export default PrehistoryPeriodPage