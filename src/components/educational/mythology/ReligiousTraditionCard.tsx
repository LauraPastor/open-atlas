import type { ReligiousTradition } from '../../../types/mythology'
import ImageCredit from '../../common/ImageCredit'

interface ReligiousTraditionCardProps {
    tradition: ReligiousTradition
}

function ReligiousTraditionCard({
    tradition,
}: ReligiousTraditionCardProps) {
    return (
        <article className="border border-line p-6 space-y-5">
            {tradition.image && (
                <figure>
                    <img
                        src={tradition.image}
                        alt={tradition.imageAlt ?? tradition.name}
                        className="w-full aspect-video object-contain"
                        loading="lazy"
                    />
                    <ImageCredit
                        attribution={tradition.imageAttribution}
                    />
                </figure>
            )}

            <div>
                <h3 className="font-display text-2xl">
                    {tradition.name}
                </h3>
                <p className="text-sm text-accent mt-2">
                    {tradition.origin}
                </p>
            </div>

            <p className="text-muted leading-relaxed">
                {tradition.description}
            </p>

            <div>
                <h4 className="font-semibold mb-2">
                    Core Beliefs
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted">
                    {tradition.beliefs.map(belief => (
                        <li key={belief}>{belief}</li>
                    ))}
                </ul>
            </div>

            <div>
                <h4 className="font-semibold mb-2">
                    Religious Practices
                </h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted">
                    {tradition.practices.map(practice => (
                        <li key={practice}>{practice}</li>
                    ))}
                </ul>
            </div>
        </article>
    )
}

export default ReligiousTraditionCard