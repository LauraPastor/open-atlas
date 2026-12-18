import type { Artefact } from '../../../types/artefact'
import ArtefactCard from './ArtefactCard'

interface ArtefactGalleryProps {
    artefacts: Artefact[]
}

function ArtefactGallery({ artefacts }: ArtefactGalleryProps) {
    const sortedArtefacts = [...artefacts].sort(
        (a, b) => a.year - b.year,
    )

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-4 gap-6">
            {sortedArtefacts.map((artefact) => (
                <ArtefactCard
                    key={artefact.id}
                    artefact={artefact}
                />
            ))}
        </div>
    )
}

export default ArtefactGallery