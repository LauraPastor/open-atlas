import type { PhilosophicalConcept } from '../../../types/philosophicalConcept'

interface PhilosophicalConceptCardProps {
    concept: PhilosophicalConcept
}

function PhilosophicalConceptCard({
    concept,
}: PhilosophicalConceptCardProps) {
    return (
        <article className="border border-line p-6 space-y-4">
            <div>
                <h3 className="font-display text-2xl">
                    {concept.name}
                </h3>

                <p className="text-accent text-sm mt-1">
                    {concept.meaning}
                </p>
            </div>

            <p className="text-muted leading-relaxed">
                {concept.description}
            </p>

            <div className="flex flex-wrap gap-2">
                {concept.traditions.map(tradition => (
                    <span
                        key={tradition}
                        className="bg-line/50 px-3 py-1 text-xs"
                    >
                        {tradition}
                    </span>
                ))}
            </div>
        </article>
    )
}

export default PhilosophicalConceptCard