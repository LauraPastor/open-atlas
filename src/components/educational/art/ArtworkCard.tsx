import type { Artwork } from '../../../types/artwork'
import ImageCredit from '../../common/ImageCredit'

interface ArtworkCardProps {
    artwork: Artwork
}

function ArtworkCard({ artwork }: ArtworkCardProps) {
    return (
        <article className="border border-line">
            <figure>
                <img
                    src={artwork.image}
                    alt={artwork.imageAlt}
                    className="w-full aspect-video object-cover"
                    loading="lazy"
                />
                <ImageCredit attribution={artwork.imageAttribution} />
            </figure>
            <div className="p-6">
                <span className="text-xs uppercase tracking-wider text-accent">
                    {artwork.category}
                </span>

                <h3 className="font-display text-2xl mt-2">
                    {artwork.title}
                </h3>

                <p className="text-sm text-muted mt-2">
                    {artwork.date} · {artwork.location}
                </p>

                <p className="text-sm leading-relaxed mt-4">
                    {artwork.description}
                </p>

                {artwork.significance && (
                    <div className="border-t border-line mt-5 pt-4">
                        <h4 className="text-sm font-medium text-accent">
                            Artistic significance
                        </h4>

                        <p className="text-sm text-muted leading-relaxed mt-2">
                            {artwork.significance}
                        </p>
                    </div>
                )}
            </div>
        </article>
    )
}

export default ArtworkCard