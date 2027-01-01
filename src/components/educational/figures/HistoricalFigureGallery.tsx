import { useState } from "react";
import type { HistoricalFigure } from "../../../types/historicalFigure";
import type { CivilisationPeriod } from "../../../types/civilisationPeriod";
import HistoricalFigureCard from "./HistoricalFigureCard";

interface HistoricalFigureGalleryProps {
    figures: HistoricalFigure[],
    periods: CivilisationPeriod[]
}


function HistoricalFigureGallery({figures, periods}: HistoricalFigureGalleryProps){
const [selectedPeriod, setSelectedPeriod] = useState('all')
const filteredFigures =
    selectedPeriod === 'all'
        ? figures
        : figures.filter(
            (figure) => figure.periodId === selectedPeriod,
        )
const availablePeriods = periods.filter(period =>
    figures.some(figure => figure.periodId === period.id)
)
    return (
     <div className="space-y-6">
            <label className="flex flex-col gap-2 max-w-xs">
                <span className="text-sm text-muted">
                    Filter by historical period
                </span>

                <select
                    value={selectedPeriod}
                    onChange={(event) =>
                        setSelectedPeriod(event.target.value)
                    }
                    className="border border-line bg-paper p-3"
                >
                    <option value="all">All periods</option>

                    {availablePeriods.map((period) => (
                        <option key={period.id} value={period.id}>
                            {period.title}
                        </option>
                    ))}
                </select>
            </label>

            {filteredFigures.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredFigures.map((figure) => (
                        <HistoricalFigureCard
                            key={figure.id}
                            figure={figure}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-muted">
                    No historical figures available for this period.
                </p>
            )}
        </div>
)
}


export default HistoricalFigureGallery