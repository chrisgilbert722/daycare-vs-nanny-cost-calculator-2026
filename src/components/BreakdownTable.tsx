import { DaycareVsNannyResult } from '../logic/daycareVsNannyCalculations';
interface BreakdownTableProps { result: DaycareVsNannyResult; }
export default function BreakdownTable({ result }: BreakdownTableProps) {
    return (
        <div className="card">
            <h3 style={{ margin: '0 0 1rem' }}>Cost Comparison Breakdown</h3>
            <table><thead><tr><th>Component</th><th>Low</th><th>High</th></tr></thead>
                <tbody>{result.breakdown.map((row, i) => (<tr key={i}><td>{row.label}</td><td>{row.valueLow}</td><td>{row.valueHigh}</td></tr>))}</tbody>
            </table>
        </div>
    );
}
