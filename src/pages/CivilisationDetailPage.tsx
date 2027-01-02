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

import ReligiousTraditionGallery from '../components/educational/mythology/ReligiousTraditionGallery'
import PhilosophicalConceptGallery from '../components/educational/philosophy/PhilosophicalConceptGallery'
import SacredTextGallery from '../components/educational/mythology/SacredTextGallery'

import ArtefactGallery from '../components/educational/artefacts/ArtefactGallery'
import ArtworkGallery from '../components/educational/art/ArtworkGallery'
import ReferenceList from '../components/educational/references/ReferenceList'

import type { PageSection } from '../types/section'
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
    const figures = completeCivilisation.figures
    const socialOrganisation = completeCivilisation.socialOrganisation
    const mythology = completeCivilisation.mythology
    const artefacts = completeCivilisation.artefacts
    const artworks = completeCivilisation.artworks
    const references = completeCivilisation.references
    const sections: PageSection[] = [
        { id: 'overview', label: 'Overview' },
        { id: 'geography', label: 'Geography' },
        { id: 'achievements', label: 'Achievements' },
    ]

    if (periods?.length) {
        sections.push({ id: 'periods', label: 'Periods' })
    }

    if (timelineEvents?.length) {
        sections.push({ id: 'timeline', label: 'Timeline' })
    }

    if (figures?.length) {
        sections.push({ id: 'figures', label: 'Historical Figures' })
    }

    if (socialOrganisation) {
        sections.push({ id: 'social-organisation', label: 'Society' })
    }

    if (mythology) {
        sections.push({ id: 'mythology', label: 'Religion & Mythology' })
    }

    if (artefacts?.length) {
        sections.push({ id: 'artefacts', label: 'Artefacts' })
    }

    if (artworks?.length) {
        sections.push({ id: 'artworks', label: 'Art' })
    }

    if (references?.length) {
        sections.push({ id: 'references', label: 'References' })
    }

    sections.push({ id: 'legacy', label: 'Legacy' })

    return (
        <CivilisationLayout civilisation={completeCivilisation} sections={sections}>
            {periods && periods.length > 0 && (
                <section id="periods" className="scroll-mt-40">
                    <SectionHeading
                        eyebrow='Through the centuries'
                        title='Historical Periods and Kingdoms'
                        description='Explore the succession and coexistence of societies, kingdoms and empires that shaped this civilisation.'
                    />
                    <CivilisationPeriods periods={periods} />
                </section>)}
            {(timelineEvents && timelineEvents.length > 0 &&
                <section id="timeline" className='scroll-mt-40' >
                    <SectionHeading
                        eyebrow="Defining moments"
                        title="Key Historical Events"
                        description="Explore the discoveries, achievements and political transformations that shaped this civilisation."
                    />
                    <Timeline events={timelineEvents} />
                </section>
            )}
            {figures && figures.length > 0 && (
                <section id="figures" className="scroll-mt-40">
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
                <section id="social-organisation" className="scroll-mt-40">
                    <SectionHeading 
                        eyebrow="Life in the ancient world"
                        title="Political and Social Organisation"
                        description="Explore how ancient societies organised their governments, economies, institutions and everyday life."
                    />
                    <ComparisonTable 
                    comparison={socialOrganisation}
                    />
                </section>
            )}
          {mythology && (
    <section id="mythology" className="scroll-mt-40 space-y-10">
        <SectionHeading
            title="Religion, Philosophy and Mythology"
        />

        <p className="text-muted leading-relaxed">
            {mythology.beliefs}
        </p>

        {!!mythology.traditions?.length && (
            <div className="space-y-6">
                <h3 className="font-display text-2xl">
                    Religious Traditions
                </h3>

                <ReligiousTraditionGallery
                    traditions={mythology.traditions}
                />
            </div>
        )}

        {!!mythology.concepts?.length && (
            <div className="space-y-6">
                <h3 className="font-display text-2xl">
                    Philosophical Concepts
                </h3>

                <PhilosophicalConceptGallery
                    key={civilisation.id}
                    concepts={mythology.concepts}
                />
            </div>
        )}

        {mythology.deities.length > 0 && (
            <div className="space-y-6">
                <h3 className="font-display text-2xl">
                    Deities
                </h3>

                <DeityGallery
                    key={civilisation.id}
                    deities={mythology.deities}
                    searchable={mythology.deities.length > 10}
                />
            </div>
        )}

        {!!mythology.sacredTexts?.length && (
            <div className="space-y-6">
                <h3 className="font-display text-2xl">
                    Sacred Texts
                </h3>

                <SacredTextGallery
                    texts={mythology.sacredTexts}
                />
            </div>
        )}

        {mythology.myths.length > 0 && (
            <div className="space-y-6">
                <h3 className="font-display text-2xl">
                    Myths and Legends
                </h3>

                <MythGallery
                    myths={mythology.myths}
                    deities={mythology.deities}
                />
            </div>
        )}
    </section>
)}
            {artefacts && artefacts.length > 0 && (
               <section id="artefacts" className="scroll-mt-40">
                    <SectionHeading
                        eyebrow="Material culture"
                        title="Artefacts"
                        description="Discover the objects that reveal the technology, knowledge and everyday life of this civilisation."
                    />

                    <ArtefactGallery artefacts={artefacts} />
                </section>
            )}

            {artworks && artworks.length > 0 && (
                <section id="artworks" className="scroll-mt-40">
                    <SectionHeading
                        eyebrow="Artistic expression"
                        title="Artistic Heritage"
                        description="Explore the artistic traditions, symbolism and monumental architecture of this civilisation."
                    />

                    <ArtworkGallery artworks={artworks} />
                </section>
            )}
            {references && references.length > 0 && (
                <section id="references" className="scroll-mt-40">
                    <SectionHeading
                    eyebrow="Further exploration"
                    title="References and Recommended Reading"
                    description="Explore academic resources, museum collections and recommended books to deepen your understanding of this civilisation."
                    />
                    <ReferenceList references={references} />
                </section>
            )}
        </CivilisationLayout>
    )
}

export default CivilisationDetailPage