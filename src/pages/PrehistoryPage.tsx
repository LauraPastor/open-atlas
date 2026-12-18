import SubjectLayout from '../components/layout/SubjectLayout'
import SectionHeading from '../components/common/SectionHeading'
import Timeline from '../components/educational/timeline/Timeline'
import { prehistoryOverview } from '../content/prehistory/en/overview'
import { timelineEvents } from '../content/prehistory/en/timeline'
import PeriodGrid from '../components/educational/periods/PeriodGrid'
import { periods } from '../content/prehistory/en/periods'
import ArtefactGallery from '../components/educational/artefacts/ArtefactGallery'
import { artefacts } from '../content/prehistory/en/artefacts'

function PrehistoryPage() {
    return (
        <SubjectLayout overview={prehistoryOverview}>

            <section id="timeline" className="scroll-mt-28">
                <SectionHeading
                    eyebrow="Through the ages"
                    title="Prehistory Timeline"
                    description="Discover the major periods, developments and discoveries that shaped prehistoric humanity."
                />
                <Timeline events={timelineEvents} />
            </section>

            <section id="periods" className="scroll-mt-28">
                <SectionHeading
                    eyebrow="Key periods"
                    title="Historical Periods"
                    description="Explore the major periods that defined prehistoric humanity."
                />
                <PeriodGrid periods={periods} basePath="/prehistory" />
            </section>

            <section id="artefacts" className="scroll-mt-28">
                <SectionHeading
                    eyebrow="Material culture"
                    title="Artefacts and Objects"
                    description="Discover archaeological objects associated with the prehistoric periods."
                />
                <ArtefactGallery artefacts={artefacts} />
            </section>

        </SubjectLayout>
    )
}

export default PrehistoryPage