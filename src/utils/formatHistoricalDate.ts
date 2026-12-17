export function formatHistoricalDate(year: number): string {
  const absoluteYear = Math.abs(year);

  const era = year < 0 ? "BCE" : "CE";

  if (absoluteYear >= 1_000_000) {
    const millions = absoluteYear / 1_000_000;

    const formattedMillions = new Intl.NumberFormat("en", {
      maximumFractionDigits: 2,
    }).format(millions);

    return `${formattedMillions} million ${era}`;
  }

  return `${absoluteYear.toLocaleString("en")} ${era}`;
}
export function formatHistoricalRange(
  startYear: number,
  endYear?: number
): string {
  if (endYear === undefined) {
    return formatHistoricalDate(startYear);
  }

  return `${formatHistoricalDate(startYear)} – ${formatHistoricalDate(
    endYear
  )}`;
}
