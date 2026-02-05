import { DaycareVsNannyInput } from '../logic/daycareVsNannyCalculations';

interface InputCardProps { inputs: DaycareVsNannyInput; setInputs: React.Dispatch<React.SetStateAction<DaycareVsNannyInput>>; }

export default function InputCard({ inputs, setInputs }: InputCardProps) {
    return (
        <div className="card">
            <div className="input-grid">
                <div className="input-group"><label>Number of Children</label><input type="number" min="1" max="6" step="1" value={inputs.numberOfChildren} onChange={e => setInputs(prev => ({ ...prev, numberOfChildren: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Weekly Care Hours</label><input type="number" min="10" max="60" step="5" value={inputs.weeklyHours} onChange={e => setInputs(prev => ({ ...prev, weeklyHours: Number(e.target.value) }))} /></div>
                <div className="input-group"><label>Daycare Rate Range</label>
                    <select value={inputs.daycareRate} onChange={e => setInputs(prev => ({ ...prev, daycareRate: e.target.value }))}>
                        <option value="budget">Budget ($175–$250/wk)</option>
                        <option value="moderate">Moderate ($250–$375/wk)</option>
                        <option value="premium">Premium ($375–$550/wk)</option>
                        <option value="luxury">Luxury ($550–$800/wk)</option>
                    </select>
                </div>
                <div className="input-group"><label>Nanny Rate Range</label>
                    <select value={inputs.nannyRate} onChange={e => setInputs(prev => ({ ...prev, nannyRate: e.target.value }))}>
                        <option value="entry">Entry ($15–$20/hr)</option>
                        <option value="experienced">Experienced ($20–$28/hr)</option>
                        <option value="premium">Premium ($28–$38/hr)</option>
                        <option value="specialized">Specialized ($38–$55/hr)</option>
                    </select>
                </div>
                <div className="input-group"><label>Payroll & Benefits Buffer</label>
                    <select value={inputs.payrollBufferPct} onChange={e => setInputs(prev => ({ ...prev, payrollBufferPct: Number(e.target.value) }))}>
                        <option value="10">10% (Taxes Only)</option>
                        <option value="15">15% (Taxes + Basic)</option>
                        <option value="20">20% (Taxes + Benefits)</option>
                        <option value="25">25% (Full Package)</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
