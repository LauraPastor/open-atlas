import { Link, useParams } from 'react-router'
import SectionHeading from '../components/common/SectionHeading'

import CivilisationLayout from '../components/layout/CivilisationLayout'
import { civilisations } from '../content/ancientCivilisations/en/civilisations'
import { civilisationDetails } from '../content/ancientCivilisations/en/details'

import CivilisationPeriods from '../components/educational/civilisations/CivilisationPeriods'
import Timeline from '../components/educational/timeline/Timeline'
import NotFoundPage from './NotFoundPage'

function CivilisationDetailPage() {
    const { civilisationSlug } = useParams()

    const civilisation = civilisations.find((civilisation) => civilisation.slug === civilisationSlug)

    if (!civilisation) {
        return <NotFoundPage />
    }
    const details = civilisationDetails[civilisation.id]

    if (!details) {
        return (
            <main className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
                <h1 className="font-display text-4xl">
                    {civilisation.title}
                </h1>

                <p className="text-muted mt-4">
                    Content coming soon.
                </p>

                <Link
                    to="/ancient-civilisations"
                    className="inline-block text-accent mt-8 hover:underline"
                >
                    ← Back to Ancient Civilisations
                </Link>
            </main>
        )
    }

    const completeCivilisation = {
        ...civilisation,
        ...details,
    }
    const periods = completeCivilisation.periods
    const timelineEvents = completeCivilisation.timelineEvents

    return (
        <CivilisationLayout civilisation={completeCivilisation}>
            {periods && periods.length > 0 && (
                <section>
                    <SectionHeading
                        eyebrow='Through the centuries'
                        title='Historical Periods and Kingdoms'
                        description='Explore the succession and coexistence of societies, kingdoms and empires that shaped this civilisation.'
                    />
                    <CivilisationPeriods periods={periods} />
                </section>)}
            {(timelineEvents && timelineEvents.length > 0 &&
                <section>
                    <SectionHeading
                        eyebrow="Defining moments"
                        title="Key Historical Events"
                        description="Explore the discoveries, achievements and political transformations that shaped this civilisation."
                    />
                    <Timeline events={timelineEvents} />
                </section>
            )}
        </CivilisationLayout>
    )
}

export default CivilisationDetailPage