import { DaycareVsNannyResult } from '../logic/daycareVsNannyCalculations';
interface ResultsPanelProps { result: DaycareVsNannyResult; }
const fmt = (n: number) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export default function ResultsPanel({ result }: ResultsPanelProps) {
    return (
        <div className="results-panel">
            <h2>Cost Comparison: Daycare vs Nanny</h2>
            <div className="hero-number">{fmt(result.daycareMonthlyCostLow)} – {fmt(result.daycareMonthlyCostHigh)}</div>
            <div className="hero-label">Monthly daycare cost estimate</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.nannyMonthlyCostLow)} – {fmt(result.nannyMonthlyCostHigh)}</div><div className="stat-label">Nanny Monthly</div></div>
                <div className="secondary-stat"><div className="stat-value">{result.breakEvenChildren}</div><div className="stat-label">Break-Even Kids</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.annualDeltaLow)} – {fmt(result.annualDeltaHigh)}</div><div className="stat-label">Annual Delta</div></div>
            </div>
        </div>
    );
}
