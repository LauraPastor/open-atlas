
import SectionHeading from "../components/common/SectionHeading"
import CivilisationGrid from "../components/educational/civilisations/CivilisationGrid"
import RangeTimeline from "../components/educational/timeline/RangeTimeline"
import SubjectLayout from "../components/layout/SubjectLayout"
import { civilisations } from "../content/ancientCivilisations/en/civilisations"
import { civilisationColors } from "../data/civilisationColors"
import { ancientCivilisations } from "../content/ancientCivilisations/en/overview"
import type { TimelineRange } from "../types/rangeTimeline"


const civilisationRanges: TimelineRange[] = civilisations.map(
    (civilisation) => ({
        id: civilisation.id,
        title: civilisation.title,
        startYear: civilisation.startYear,
        endYear: civilisation.endYear,
        color: civilisationColors[civilisation.id],
    }),
)
function AncientCivilisationsPage() {
    return (
        <SubjectLayout overview={ancientCivilisations} >
            <section id="civilisations" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="The ancient world"
                    title="Explore Ancient Civilisations"
                    description="Discover the societies that shaped the foundations of the modern world."
                />
                <CivilisationGrid civilisations={civilisations} basePath="/ancient-civilisations" />
            </section>
            <section id="timeline" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Across the centuries"
                    title="Comparative Timeline"
                    description="Discover how ancient civilisations developed, coexisted and overlapped throughout history."
                />
                <RangeTimeline ranges={civilisationRanges} interval={500} label="Civilisation" />
                <p className="text-sm text-muted leading-relaxed mt-4">
                    These chronological ranges represent selected historical
                    boundaries rather than the absolute origins or disappearance
                    of each civilisation. Cultural traditions often continued
                    beyond political transitions.
                </p>
            </section>
        </SubjectLayout>
    )
}

export default AncientCivilisationsPage