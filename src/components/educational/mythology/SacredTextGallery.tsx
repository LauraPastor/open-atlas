import type { SacredText } from '../../../types/sacredText'

interface SacredTextGalleryProps {
    texts: SacredText[]
}

function SacredTextGallery({ texts }: SacredTextGalleryProps) {
    const groupedTexts = texts.reduce<Record<string, SacredText[]>>(
        (groups, text) => {
            if (!groups[text.tradition]) {
                groups[text.tradition] = []
            }

            groups[text.tradition].push(text)

            return groups
        },
        {},
    )

    return (
        <div className="space-y-8">
            {Object.entries(groupedTexts).map(([tradition, texts]) => (
                <div key={tradition} className="space-y-4">
                    <h4 className="font-display text-xl">
                        {tradition}
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {texts.map(text => (
                            <article
                                key={text.id}
                                className="border border-line p-6 space-y-3"
                            >
                                <span className="text-xs text-accent uppercase">
                                    {text.category}
                                </span>

                                <h5 className="font-display text-xl">
                                    {text.title}
                                </h5>

                                <p className="text-sm text-muted">
                                    {text.date}
                                </p>

                                <p className="text-muted leading-relaxed">
                                    {text.description}
                                </p>

                                <div>
                                    <h6 className="font-semibold text-sm">
                                        Cultural Significance
                                    </h6>

                                    <p className="text-sm text-muted mt-1">
                                        {text.significance}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default SacredTextGallery