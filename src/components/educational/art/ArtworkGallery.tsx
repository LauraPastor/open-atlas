import type { Artwork } from '../../../types/artwork'
import ArtworkCard from './ArtworkCard'

interface ArtworkGalleryProps {
    artworks: Artwork[]
}

function ArtworkGallery({ artworks }: ArtworkGalleryProps) {
    const mappedArtworks = artworks.map((artwork) => (
        <ArtworkCard
            key={artwork.id}
            artwork={artwork}
        />
    ))

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-2 gap-6">
            {mappedArtworks.length > 0 ? mappedArtworks : (
                <p className="text-muted">
                    No artworks available.
                </p>
            )}
        </div>
    )
}

export default ArtworkGallery