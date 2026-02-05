export interface DaycareVsNannyInput {
  numberOfChildren: number;
  weeklyHours: number;
  daycareRate: string;
  nannyRate: string;
  payrollBufferPct: number;
}

export interface DaycareVsNannyResult {
  daycareMonthlyCostLow: number;
  daycareMonthlyCostHigh: number;
  nannyMonthlyCostLow: number;
  nannyMonthlyCostHigh: number;
  breakEvenChildren: number;
  annualDeltaLow: number;
  annualDeltaHigh: number;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const DAYCARE_WEEKLY: Record<string, [number, number]> = {
  'budget': [175, 250],
  'moderate': [250, 375],
  'premium': [375, 550],
  'luxury': [550, 800],
};

const NANNY_HOURLY: Record<string, [number, number]> = {
  'entry': [15, 20],
  'experienced': [20, 28],
  'premium': [28, 38],
  'specialized': [38, 55],
};

export function calculateDaycareVsNanny(input: DaycareVsNannyInput): DaycareVsNannyResult {
  const daycare = DAYCARE_WEEKLY[input.daycareRate] ?? DAYCARE_WEEKLY['moderate']!;
  const nanny = NANNY_HOURLY[input.nannyRate] ?? NANNY_HOURLY['experienced']!;
  const payrollMult = 1 + (input.payrollBufferPct / 100);

  const daycareWeeklyLow = daycare[0] * input.numberOfChildren;
  const daycareWeeklyHigh = daycare[1] * input.numberOfChildren;
  const daycareMonthlyCostLow = daycareWeeklyLow * 4.33;
  const daycareMonthlyCostHigh = daycareWeeklyHigh * 4.33;

  const nannyWeeklyBaseLow = nanny[0] * input.weeklyHours;
  const nannyWeeklyBaseHigh = nanny[1] * input.weeklyHours;
  const nannyWeeklyLow = nannyWeeklyBaseLow * payrollMult;
  const nannyWeeklyHigh = nannyWeeklyBaseHigh * payrollMult;
  const nannyMonthlyCostLow = nannyWeeklyLow * 4.33;
  const nannyMonthlyCostHigh = nannyWeeklyHigh * 4.33;

  const avgNannyWeekly = (nannyWeeklyLow + nannyWeeklyHigh) / 2;
  const avgDaycarePerChild = (daycare[0] + daycare[1]) / 2;
  const breakEvenChildren = avgDaycarePerChild > 0 ? Math.ceil(avgNannyWeekly / avgDaycarePerChild) : 0;

  const annualDeltaLow = (daycareMonthlyCostLow - nannyMonthlyCostLow) * 12;
  const annualDeltaHigh = (daycareMonthlyCostHigh - nannyMonthlyCostHigh) * 12;

  const breakdown: DaycareVsNannyResult['breakdown'] = [
    { label: 'Daycare Weekly (per child)', valueLow: fmt(daycare[0]), valueHigh: fmt(daycare[1]) },
    { label: `Daycare Weekly (${input.numberOfChildren} children)`, valueLow: fmt(daycareWeeklyLow), valueHigh: fmt(daycareWeeklyHigh) },
    { label: 'Daycare Monthly', valueLow: fmt(daycareMonthlyCostLow), valueHigh: fmt(daycareMonthlyCostHigh) },
    { label: 'Nanny Hourly Rate', valueLow: `$${nanny[0]}`, valueHigh: `$${nanny[1]}` },
    { label: `Nanny Weekly (${input.weeklyHours} hrs + ${input.payrollBufferPct}% buffer)`, valueLow: fmt(nannyWeeklyLow), valueHigh: fmt(nannyWeeklyHigh) },
    { label: 'Nanny Monthly', valueLow: fmt(nannyMonthlyCostLow), valueHigh: fmt(nannyMonthlyCostHigh) },
    { label: 'Annual Cost Delta (Daycare − Nanny)', valueLow: fmt(annualDeltaLow), valueHigh: fmt(annualDeltaHigh) },
  ];

  return { daycareMonthlyCostLow, daycareMonthlyCostHigh, nannyMonthlyCostLow, nannyMonthlyCostHigh, breakEvenChildren, annualDeltaLow, annualDeltaHigh, breakdown };
}

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}
