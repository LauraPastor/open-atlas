import type { Deity } from '../../../types/mythology'
import ImageCredit from '../../common/ImageCredit'

interface DeityCardProps {
    deity: Deity
}

function DeityCard({ deity }: DeityCardProps) {
    return (
        <article className="border border-line overflow-hidden">
            {deity.image && (
                <figure>
                    <div className="aspect-[4/3] bg-line/30 p-4">
                        <img
                            src={deity.image}
                            alt={deity.imageAlt ?? ''}
                            loading="lazy"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <ImageCredit attribution={deity.imageAttribution} />
                </figure>
            )}

            <div className="p-6">
                <p className="text-sm text-accent">
                    {deity.domain}
                </p>

                <h3 className="font-display text-3xl mt-2">
                    {deity.name}
                </h3>

                {deity.alternativeNames &&
                    deity.alternativeNames.length > 0 && (
                        <p className="text-sm text-muted mt-2">
                            Also known as: {deity.alternativeNames.join(', ')}
                        </p>
                    )}

                <p className="text-muted leading-relaxed mt-4">
                    {deity.description}
                </p>

                {deity.symbols.length > 0 && (
                    <div className="mt-4">
                        <h4 className="font-medium mb-2">
                            Symbols
                        </h4>

                        <div className="flex flex-wrap gap-2">
                            {deity.symbols.map((symbol) => (
                                <span
                                    key={symbol}
                                    className="border border-line px-3 py-1 text-sm"
                                >
                                    {symbol}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    )
}

export default DeityCard