import SubjectLayout from '../components/layout/SubjectLayout'
import SectionHeading from '../components/common/SectionHeading'
import Timeline from '../components/educational/timeline/Timeline'
import { prehistoryOverview } from '../content/prehistory/en/overview'
import { timelineEvents } from '../content/prehistory/en/timeline'
import PeriodGrid from '../components/educational/periods/PeriodGrid'
import { periods } from '../content/prehistory/en/periods'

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
                <PeriodGrid periods={periods} basePath="/prehistory" />

            </section>

        </SubjectLayout>
    )
}

export default PrehistoryPage