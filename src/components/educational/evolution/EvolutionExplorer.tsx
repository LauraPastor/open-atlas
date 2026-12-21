import { useState } from 'react'
import type { Hominin } from '../../../types/hominin'
import { formatHistoricalDate } from '../../../utils/formatHistoricalDate'
import ImageCredit from '../../common/ImageCredit'

interface EvolutionExplorerProps {
    species: Hominin[]
}

function EvolutionExplorer({ species }: EvolutionExplorerProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null)

    const selectedSpecies =
        species.find((item) => item.id === selectedId) ?? species[0]

    if (!selectedSpecies) return null

    return (
        <div className="border border-line">

            <div className="flex overflow-x-auto border-b border-line">
                {species.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setSelectedId(item.id)}
                        aria-pressed={selectedSpecies.id === item.id}
                        className={`flex-1 shrink-0 px-6 py-4 text-sm
                            whitespace-nowrap cursor-pointer transition-colors
                            ${selectedSpecies.id === item.id
                                ? 'bg-accent text-paper'
                                : 'hover:bg-line/50 text-muted'
                            }`}
                    >
                        {item.name}
                    </button>
                ))}
            </div>

            <article className="grid lg:grid-cols-2">

                <figure>
                    <div className="bg-line/30 aspect-square">
                        <img
                            src={selectedSpecies.image}
                            alt={selectedSpecies.imageAlt}
                            className="w-full h-full object-contain"
                            loading="lazy"
                        />
                        <ImageCredit attribution={selectedSpecies.imageAttribution} />
                    </div>
                </figure>

                <div className="p-6 lg:p-10">

                    <span className="text-accent text-sm font-medium">
                        {formatHistoricalDate(selectedSpecies.startYear)}
                        {' – '}
                        {selectedSpecies.endYear === null
                            ? 'Present'
                            : formatHistoricalDate(selectedSpecies.endYear)}
                    </span>

                    <h3 className="font-display text-3xl lg:text-4xl mt-4 italic">
                        {selectedSpecies.name}
                    </h3>

                    <dl className="space-y-4 mt-6 text-sm">
                        <div>
                            <dt className="text-muted">Geographical distribution</dt>
                            <dd className="font-medium mt-1">
                                {selectedSpecies.region}
                            </dd>
                        </div>

                        <div>
                            <dt className="text-muted">Brain capacity</dt>
                            <dd className="font-medium mt-1">
                                {selectedSpecies.brainCapacity}
                            </dd>
                        </div>
                    </dl>

                    <p className="text-muted leading-relaxed mt-6">
                        {selectedSpecies.description}
                    </p>

                    <h4 className="font-medium mt-8">
                        Key Characteristics
                    </h4>

                    <ul className="space-y-3 mt-4">
                        {selectedSpecies.characteristics.map((item) => (
                            <li key={item} className="flex gap-3 text-sm">
                                <span className="text-accent">—</span>
                                {item}
                            </li>
                        ))}
                    </ul>

                </div>
            </article>
        </div>
    )
}

export default EvolutionExplorer