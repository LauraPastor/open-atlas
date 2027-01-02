import type { Comparison } from '../../../types/comparison'

interface ComparisonTableProps {
    comparison: Comparison
}

function ComparisonTable({ comparison }: ComparisonTableProps) {
    return (
        <div className="overflow-x-auto border border-line">
            <table className="w-full min-w-[600px] text-left">
                <thead className="bg-line/50">
                    <tr>
                        <th scope="col" className="p-5">
                            Aspect
                        </th>

                        {comparison.columns.map((column) => (
                            <th
                                key={column}
                                scope="col"
                                className="p-5 font-display text-xl"
                            >
                                {column}
                            </th>
                        ))}
                    </tr>
                </thead>
               
                <tbody>
                    {comparison.rows.map((row) => (
                        <tr
                            key={row.id}
                            className="border-t border-line hover:bg-line/20"
                        >
                            <th
                                scope="row"
                                className="p-5 font-medium text-accent"
                            >
                                {row.aspect}
                            </th>

                            {row.values.map((value, index) => (
                                <td
                                    key={comparison.columns[index]}
                                    className="p-5 text-sm text-muted leading-relaxed"
                                >
                                    {value}
                                </td>
                            ))}
                        </tr>
                        
                    ))}
                </tbody>
                  {comparison.note && (
                    <tfoot className="bg-line/50 border-t border-line">
                        <tr>
                            <td colSpan={comparison.columns.length + 1} className="p-5 text-sm text-muted">
                                {comparison.note}
                            </td>
                        </tr>
                    </tfoot>
                )}
            </table>
           
        </div>
    )
}

export default ComparisonTable