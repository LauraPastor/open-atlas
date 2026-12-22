
import SubjectLayout from "../components/layout/SubjectLayout"
import { ancientCivilisations } from "../content/ancientCivilisations/en/overview"


function AncientCivilisationsPage() {


    return (
        <SubjectLayout overview={ancientCivilisations} >
            <section id="timeline" className="scroll-mt-28">

            </section>
        </SubjectLayout>
    )
}

export default AncientCivilisationsPage