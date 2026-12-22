
import SectionHeading from "../components/common/SectionHeading"
import CivilisationGrid from "../components/educational/civilisations/CivilisationGrid"
import SubjectLayout from "../components/layout/SubjectLayout"
import { civilisations } from "../content/ancientCivilisations/en/civilisations"

import { ancientCivilisations } from "../content/ancientCivilisations/en/overview"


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

            </section>
        </SubjectLayout>
    )
}

export default AncientCivilisationsPage