import { useState } from "react";
import type { PhilosophicalConcept } from "../../../types/philosophicalConcept";
import PhilosophicalConceptCard from "./PhilosophicalConceptCard";

interface PhilosophicalConceptGalleryProps {
    concepts: PhilosophicalConcept[]
}

function PhilosophicalConceptGallery({
    concepts,
}: PhilosophicalConceptGalleryProps) {
    const [selectedTradition, setSelectedTradition] = useState('all')
    const filteredConcepts =
        selectedTradition === 'all'
            ? concepts
            : concepts.filter(
                (concept) => concept.traditions.includes(selectedTradition),
            )
   const availableTraditions = Array.from(
    new Set(concepts.flatMap(concept => concept.traditions))
    ).sort((a, b) => a.localeCompare(b))
    return (
        <div className="space-y-6">
            <label className="flex flex-col gap-2 max-w-xs">
                <span className="text-sm text-muted">
                    Filter by philosophical tradition
                </span>

                <select
                    value={selectedTradition}
                    onChange={(event) =>
                        setSelectedTradition(event.target.value)
                    }
                    className="border border-line bg-paper p-3"
                >
                    <option value="all">All traditions</option>

                    {availableTraditions.map((tradition) => (
                        <option key={tradition} value={tradition}>
                            {tradition}
                        </option>
                    ))}
                </select>
            </label>

            {filteredConcepts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredConcepts.map((concept) => (
                        <PhilosophicalConceptCard
                            key={concept.id}
                            concept={concept}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-muted">
                    No philosophical concepts available for this tradition.
                </p>
            )}
        </div>
    )
}

export default PhilosophicalConceptGallery