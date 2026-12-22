import { Link } from 'react-router'
import type { Civilisation } from '../../../types/civilisation'
import { formatHistoricalRange } from '../../../utils/formatHistoricalDate'

interface CivilisationCardProps {
    civilisation: Civilisation
    basePath: string
}

function CivilisationCard({
    civilisation,
    basePath,
}: CivilisationCardProps) {
    return (
        <Link
            to={`${basePath}/${civilisation.slug}`}
            className="group block border border-line
                hover:border-accent transition-colors"
        >
            <div className="overflow-hidden aspect-video">
                <img
                    src={civilisation.image}
                    alt={civilisation.imageAlt}
                    loading="lazy"
                    className="w-full h-full object-cover
                        transition-transform duration-500
                        group-hover:scale-105"
                />
            </div>

            <div className="p-6">
                <span className="text-xs uppercase tracking-wider text-accent">
                    {civilisation.region}
                </span>

                <h3 className="font-display text-2xl mt-2">
                    {civilisation.title}
                </h3>

                <p className="text-sm text-muted mt-2">
                    {formatHistoricalRange(
                        civilisation.startYear,
                        civilisation.endYear,
                    )}
                </p>

                <p className="text-sm leading-relaxed mt-4">
                    {civilisation.summary}
                </p>

                <span className="inline-block text-sm text-accent mt-6">
                    Explore civilisation →
                </span>
            </div>
        </Link>
    )
}

export default CivilisationCard