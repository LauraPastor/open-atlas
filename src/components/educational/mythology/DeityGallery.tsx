import { useState } from 'react'
import type { Deity } from '../../../types/mythology'
import DeityCard from './DeityCard'

interface DeityGalleryProps {
    deities: Deity[]
    searchable?: boolean
}

function DeityGallery({ deities, searchable= false }: DeityGalleryProps) {
    const [searchDeities, setSearchDeities] = useState('')

    const normalizedSearch = searchDeities.trim().toLowerCase()

    const filteredDeities = searchable? deities.filter((deity) => {
        return (
            deity.name.toLowerCase().includes(normalizedSearch) ||
            deity.domain.toLowerCase().includes(normalizedSearch) ||
            deity.alternativeNames?.some((name) =>
                name.toLowerCase().includes(normalizedSearch)
            )
        ) 
    }): deities

    return (
        <div className="space-y-6">
          { searchable && <label className="flex flex-col gap-2 max-w-sm">
                <span className="text-sm text-muted">
                    Search the pantheon
                </span>

                <input
                    type="search"
                    placeholder="Search deities..."
                    value={searchDeities}
                    onChange={(e) => setSearchDeities(e.target.value)}
                    className="border border-line bg-paper p-3"
                />
            </label>}

            {filteredDeities.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredDeities.map((deity) => (
                        <DeityCard key={deity.id} deity={deity} />
                    ))}
                </div>
            ) : (
                <p className="text-muted">
                    No deities match your search.
                </p>
            )}
        </div>
    )
}

export default DeityGallery