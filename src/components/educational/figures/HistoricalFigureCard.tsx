import type { HistoricalFigure } from '../../../types/historicalFigure'
import ImageCredit from '../../common/ImageCredit'

interface HistoricalFigureCardProps {
    figure: HistoricalFigure
}

function HistoricalFigureCard({ figure }: HistoricalFigureCardProps) {
    return (
        <article className="border border-line overflow-hidden">
            {figure.image && (
                <figure>
                    <div className="aspect-[4/3] bg-line/30 p-4">
                        <img
                            src={figure.image}
                            alt={figure.imageAlt ?? ''}
                            loading="lazy"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <ImageCredit attribution={figure.imageAttribution} />
                </figure>
            )}

            <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-accent">
                    {figure.role}
                </p>

                <h3 className="font-display text-2xl mt-2">
                    {figure.name}
                </h3>

                <p className="text-sm text-muted mt-2">
                    {figure.lifespan}
                </p>

                <p className="text-muted leading-relaxed mt-4">
                    {figure.description}
                </p>

                <h4 className="font-medium mt-6 mb-3">
                    Key contributions
                </h4>

                <ul className="list-disc pl-5 text-sm text-muted space-y-2">
                    {figure.achievements.map((achievement) => (
                        <li key={achievement}>
                            {achievement}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    )
}

export default HistoricalFigureCard