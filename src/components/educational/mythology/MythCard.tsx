import type { Myth, Deity } from '../../../types/mythology'

interface MythCardProps {
    myth: Myth
    deities: Deity[]
}

function MythCard({ myth, deities }: MythCardProps) {
    const relatedDeities = deities.filter((deity) =>
        myth.relatedDeityIds.includes(deity.id)
    )

    return (
        <article className="border border-line p-6">
            <h3 className="font-display text-2xl">
                {myth.title}
            </h3>

            <p className="text-muted leading-relaxed mt-4">
                {myth.summary}
            </p>

            <div className="mt-6">
                <h4 className="font-medium mb-2">
                    Cultural significance
                </h4>

                <p className="text-muted leading-relaxed">
                    {myth.significance}
                </p>
            </div>

            {relatedDeities.length > 0 && (
                <div className="border-t border-line mt-6 pt-4">
                    <h4 className="font-medium mb-3">
                        Related deities
                    </h4>

                    <div className="flex flex-wrap gap-2">
                        {relatedDeities.map((deity) => (
                            <span
                                key={deity.id}
                                className="bg-accent/10 text-accent px-3 py-1 text-sm rounded-full"
                            >
                                {deity.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}
        </article>
    )
}

export default MythCard