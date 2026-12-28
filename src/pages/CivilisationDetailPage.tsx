import { Link, useParams } from 'react-router'
import SectionHeading from '../components/common/SectionHeading'

import CivilisationLayout from '../components/layout/CivilisationLayout'
import { civilisations } from '../content/ancientCivilisations/en/civilisations'
import { civilisationDetails } from '../content/ancientCivilisations/en/details'

import CivilisationPeriods from '../components/educational/civilisations/CivilisationPeriods'
import Timeline from '../components/educational/timeline/Timeline'
import HistoricalFigureGallery from '../components/educational/figures/HistoricalFigureGallery'
import ComparisonTable from '../components/educational/comparison/ComparisonTable'
import DeityGallery from '../components/educational/mythology/DeityGallery'
import MythGallery from '../components/educational/mythology/MythGallery'
import ArtefactGallery from '../components/educational/artefacts/ArtefactGallery'
import ArtworkGallery from '../components/educational/art/ArtworkGallery'
import ReferenceList from '../components/educational/references/ReferenceList'

import NotFoundPage from './NotFoundPage'
import { mesopotamianReferences } from '../content/ancientCivilisations/en/mesopotamia/references'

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
    const figures = completeCivilisation.figures
    const socialOrganisation = completeCivilisation.socialOrganisation
    const mythology = completeCivilisation.mythology
    const artefacts = completeCivilisation.artefacts
    const artworks = completeCivilisation.artworks
    const references = completeCivilisation.reference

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
            {figures && figures.length > 0 && (
                <section>
                    <SectionHeading
                        eyebrow="People who shaped history"
                        title="Historical Figures"
                        description="Discover the rulers, intellectuals and influential individuals who shaped the political, cultural and scientific development of this civilisation."
                    />

                    <HistoricalFigureGallery
                        figures={figures}
                        periods={periods ?? []}
                    />
                </section>
            )}
            {socialOrganisation && (
                <section>
                    <SectionHeading 
                        eyebrow="Life in the ancient world"
                        title="Political and Social Organisation"
                        description="Explore how ancient societies organised their governments, economies, institutions and everyday life."
                    />
                    <ComparisonTable 
                    comparison={socialOrganisation}
                    />
                     <p className="text-sm text-muted leading-relaxed mt-4">
                    These comparisons describe broad historical patterns. Political institutions, social structures and individual rights varied considerably across periods, cities and social classes.
                </p>
                </section>
            )}
           {mythology && (
                <section>
                    <SectionHeading
                        eyebrow="Gods and sacred traditions"
                        title="Religion and Mythology"
                        description="Explore the religious beliefs, divine figures and mythological traditions of this civilisation."
                    />

                    <p className="text-muted leading-relaxed mb-8">
                        {mythology.beliefs}
                    </p>

                    <DeityGallery deities={mythology.deities} />
                    <div className="mt-12">
                        <h3 className="font-display text-3xl mb-6">
                            Myths and Legends
                        </h3>

                        <MythGallery
                            myths={mythology.myths}
                            deities={mythology.deities}
                        />
                    </div>
                </section>
            )}
            {artefacts && artefacts.length > 0 && (
                <section>
                    <SectionHeading
                        eyebrow="Material culture"
                        title="Artefacts"
                        description="Discover the objects that reveal the technology, knowledge and everyday life of this civilisation."
                    />

                    <ArtefactGallery artefacts={artefacts} />
                </section>
            )}

            {artworks && artworks.length > 0 && (
                <section>
                    <SectionHeading
                        eyebrow="Artistic expression"
                        title="Artistic Heritage"
                        description="Explore the artistic traditions, symbolism and monumental architecture of this civilisation."
                    />

                    <ArtworkGallery artworks={artworks} />
                </section>
            )}
            {references && references.length > 0 && (
                <section>
                    <SectionHeading
                    eyebrow="Further exploration"
                    title="References and Recommended Reading"
                    description="Explore academic resources, museum collections and recommended books to deepen your understanding of this civilisation."
                    />
                    <ReferenceList references={mesopotamianReferences} />
                </section>
            )}
        </CivilisationLayout>
    )
}

export default CivilisationDetailPage