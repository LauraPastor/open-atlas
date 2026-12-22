import type { Civilisation } from "../../../types/civilisation";
import CivilisationCard from "./CivilisationCard";

interface CivilisationGridProps {
    civilisations: Civilisation[]
    basePath: string
}

function CivilisationGrid({ civilisations, basePath }: CivilisationGridProps) {
    const sortedCivilisations = [...civilisations].sort(
        (a, b) => a.startYear - b.startYear,
    )
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCivilisations.length > 0 ? (
                sortedCivilisations.map((civilisation) => (
                    <CivilisationCard
                        key={civilisation.id}
                        civilisation={civilisation}
                        basePath={basePath}
                    />
                ))
            ) : (
                <p className="text-muted col-span-full">
                    No civilisations available.
                </p>
            )}
        </div>
    )
}

export default CivilisationGrid