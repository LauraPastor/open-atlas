import type { Deity, Myth } from '../../../types/mythology'
import MythCard from './MythCard'

interface MythGalleryProps {
    myths: Myth[]
    deities: Deity[]
}

function MythGallery({ myths, deities }: MythGalleryProps) {
    return myths.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myths.map((myth) => (
                <MythCard key={myth.id} myth={myth} deities={deities} />
            ))}
        </div>
    ) : (
        <p className="text-muted">No myths available.</p>
    )
}

export default MythGallery