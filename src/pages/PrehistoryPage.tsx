import SubjectLayout from '../components/layout/SubjectLayout'
import { prehistorySections } from '../content/prehistory/en/sections'
import SectionHeading from '../components/common/SectionHeading'
import Timeline from '../components/educational/timeline/Timeline'
import { prehistoryOverview } from '../content/prehistory/en/overview'
import { timelineEvents } from '../content/prehistory/en/timeline'
import PeriodGrid from '../components/educational/periods/PeriodGrid'
import { periods } from '../content/prehistory/en/periods'
import EvolutionExplorer from '../components/educational/evolution/EvolutionExplorer'
import { hominins } from '../content/prehistory/en/hominins'
import EvolutionTimeline from '../components/educational/evolution/EvolutionTimeline'
import ComparisonTable from '../components/educational/comparison/ComparisonTable'
import { neolithicRevolution } from '../content/prehistory/en/neolithicRevolution'
import ArtworkGallery from '../components/educational/art/ArtworkGallery'
import { prehistoricArt } from '../content/shared/en/prehistoricArt'
import ArtefactGallery from '../components/educational/artefacts/ArtefactGallery'
import { artefacts } from '../content/prehistory/en/artefacts'
import { prehistoryReferences } from '../content/prehistory/en/references'
import ReferenceList from '../components/educational/references/ReferenceList'


function PrehistoryPage() {
    return (
        <SubjectLayout overview={prehistoryOverview} sections={prehistorySections}>

            <section id="timeline" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Through the ages"
                    title="Prehistory Timeline"
                    description="Discover the major periods, developments and discoveries that shaped prehistoric humanity."
                />
                <Timeline events={timelineEvents} />
            </section>

            <section id="periods" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Key periods"
                    title="Historical Periods"
                    description="Explore the major periods that defined prehistoric humanity."
                />
                <PeriodGrid periods={periods} basePath="/prehistory" />
                <p className="text-sm text-muted leading-relaxed mt-4">
                    The dates of prehistoric periods are approximate and vary
                    considerably between geographical regions. Transitions
                    between periods were gradual, and different technologies
                    and ways of life often coexisted.
                </p>
            </section>

            <section id="human-evolution" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Our origins"
                    title="Human Evolution"
                    description="Explore the diversity of our evolutionary relatives and the biological and cultural developments that shaped humanity."
                />

                <EvolutionExplorer species={hominins} />

                <p className="text-sm text-muted leading-relaxed mt-4">
                    Human evolution is a branching process, not a linear
                    progression. Several hominin species coexisted, and
                    their evolutionary relationships remain an area of
                    scientific research.
                </p>
                <div className="mt-12">
                    <SectionHeading
                        eyebrow="Evolutionary coexistence"
                        title="Human Evolution Timeline"
                        description="Compare the approximate time ranges of different hominin species and discover how their existence overlapped."
                    />

                    <EvolutionTimeline species={hominins} />

                    <p className="text-xs text-muted mt-4">
                        Time ranges are approximate and based on available
                        archaeological and fossil evidence. They do not
                        necessarily represent the exact emergence or
                        extinction of each species.
                    </p>
                </div>
            </section>

            <section id="neolithic-revolution" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="The birth of agriculture"
                    title="The Neolithic Revolution"
                    description="Discover how the transition from hunting and gathering to agriculture transformed human societies."
                />

                <ComparisonTable comparison={neolithicRevolution} />

                <p className="text-sm text-muted leading-relaxed mt-4">
                    The Neolithic Revolution was a gradual process that
                    occurred independently in different regions of the world.
                    Not all societies adopted agriculture, and many combined
                    farming with hunting and gathering.
                </p>
            </section>
            <section id="prehistoric-art" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Symbolic expression"
                    title="Prehistoric Art"
                    description="Explore the earliest forms of artistic expression, from cave paintings and figurines to monumental architecture."
                />
                <ArtworkGallery artworks={prehistoricArt} />
            </section>

            <section id="artefacts" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Material culture"
                    title="Artefacts and Objects"
                    description="Discover archaeological objects associated with the prehistoric periods."
                />
                <ArtefactGallery artefacts={artefacts} />
            </section>

            <section id="references" className="scroll-mt-40">
                <SectionHeading
                    eyebrow="Further exploration"
                    title="References and Recommended Reading"
                    description="Explore reliable sources and recommended books to deepen your understanding of Prehistory."
                />
                <ReferenceList references={prehistoryReferences} />
            </section>

        </SubjectLayout>
    )
}

export default PrehistoryPage