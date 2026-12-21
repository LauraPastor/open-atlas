import type { Artefact } from '../../../types/artefact'
import { formatHistoricalDate } from '../../../utils/formatHistoricalDate'
import ImageCredit from '../../common/ImageCredit'

interface ArtefactCardProps {
    artefact: Artefact
}

function ArtefactCard({ artefact }: ArtefactCardProps) {
    return (
        <article className="group border border-line overflow-hidden">

            <figure>
                <div className="aspect-square bg-line/30 overflow-hidden p-6">
                    <img
                        src={artefact.image}
                        alt={artefact.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-contain
                        transition-transform duration-500
                        group-hover:scale-105"
                    />
                    <ImageCredit attribution={artefact.imageAttribution} />
                </div>
            </figure>

            <div className="p-6 border-t border-line">
                <span className="text-accent text-sm font-medium">
                    c. {formatHistoricalDate(artefact.year)}
                </span>

                <h3 className="font-display text-2xl mt-3">
                    {artefact.title}
                </h3>

                <dl className="text-sm text-muted space-y-1 mt-4">
                    <div>
                        <dt className="inline font-medium">Location: </dt>
                        <dd className="inline">{artefact.location}</dd>
                    </div>

                    <div>
                        <dt className="inline font-medium">Material: </dt>
                        <dd className="inline">{artefact.material}</dd>
                    </div>
                </dl>

                <p className="text-muted leading-relaxed mt-4">
                    {artefact.description}
                </p>
            </div>

        </article>
    )
}

export default ArtefactCard