import type { ReligiousTradition } from '../../../types/mythology'
import ReligiousTraditionCard from './ReligiousTraditionCard'

interface ReligiousTraditionGalleryProps {
    traditions: ReligiousTradition[]
}

function ReligiousTraditionGallery({
    traditions,
}: ReligiousTraditionGalleryProps) {
    return traditions.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {traditions.map((tradition) => (
                <ReligiousTraditionCard
                    key={tradition.id}
                    tradition={tradition}
                />
            ))}
        </div>
    ) : (
        <p className="text-muted">No religious traditions available.</p>
    )
}

export default ReligiousTraditionGallery