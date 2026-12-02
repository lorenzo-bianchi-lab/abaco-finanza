/**
 * Pure calculation functions behind the /tools/ calculators.
 * They run in the reader's browser (no data leaves the page) and are tested by
 * scripts/examples/tools-calculators.mjs, which recomputes results independently.
 * Rates are passed as decimals (4% = 0.04). Only erasable TypeScript syntax is used,
 * so Node can import this file directly for the checks.
 */

export interface YearRow {
  year: number;
  /** Money paid in up to the end of the year (initial amount included). */
  contributed: number;
  /** Interest or growth earned up to the end of the year. */
  growth: number;
  /** Balance at the end of the year. */
  balance: number;
}

/** Equivalent monthly rate for a nominal annual rate compounded `periodsPerYear` times. */
export function monthlyRateFromNominal(annualRate: number, periodsPerYear: number): number {
  return (1 + annualRate / periodsPerYear) ** (periodsPerYear / 12) - 1;
}

/** Monthly rate equivalent to an effective annual rate. */
export function monthlyRateFromEffective(annualRate: number): number {
  return (1 + annualRate) ** (1 / 12) - 1;
}

/** Effective annual rate of a nominal rate compounded `periodsPerYear` times. */
export function effectiveAnnualRate(annualRate: number, periodsPerYear: number): number {
  return (1 + annualRate / periodsPerYear) ** periodsPerYear - 1;
}

export interface CompoundInput {
  initial: number;
  monthly: number;
  annualRate: number;
  years: number;
  /** 1 = yearly, 4 = quarterly, 12 = monthly, 365 = daily. */
  periodsPerYear: number;
}

export interface CompoundResult {
  futureValue: number;
  totalContributed: number;
  totalGrowth: number;
  effectiveRate: number;
  rows: YearRow[];
}

/**
 * Compound growth with monthly contributions paid at the end of each month.
 * Interest compounds at the chosen frequency; contributions earn the equivalent monthly rate.
 */
export function compoundInterest({ initial, monthly, annualRate, years, periodsPerYear }: CompoundInput): CompoundResult {
  const i = monthlyRateFromNominal(annualRate, periodsPerYear);
  const months = Math.round(years * 12);
  let balance = initial;
  let contributed = initial;
  const rows: YearRow[] = [];
  for (let m = 1; m <= months; m++) {
    balance = balance * (1 + i) + monthly;
    contributed += monthly;
    if (m % 12 === 0 || m === months) {
      rows.push({ year: Math.ceil(m / 12), contributed, growth: balance - contributed, balance });
    }
  }
  return {
    futureValue: balance,
    totalContributed: contributed,
    totalGrowth: balance - contributed,
    effectiveRate: effectiveAnnualRate(annualRate, periodsPerYear),
    rows,
  };
}

/** Constant installment of a loan repaid in `months` payments (French amortization). */
export function loanPayment(principal: number, annualRate: number, months: number): number {
  if (months <= 0) return NaN;
  const i = annualRate / 12;
  if (i === 0) return principal / months;
  return (principal * i) / (1 - (1 + i) ** -months);
}

export interface AmortizationYear {
  year: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
}

export interface MortgageResult {
  loan: number;
  loanToValue: number;
  payment: number;
  totalPaid: number;
  totalInterest: number;
  schedule: AmortizationYear[];
}

/** Mortgage with a fixed rate and monthly installments; the schedule is grouped by year. */
export function mortgage(price: number, downPayment: number, annualRate: number, years: number): MortgageResult {
  const loan = Math.max(price - downPayment, 0);
  const months = Math.round(years * 12);
  const payment = loanPayment(loan, annualRate, months);
  const i = annualRate / 12;
  const schedule: AmortizationYear[] = [];
  let balance = loan;
  let principalYear = 0;
  let interestYear = 0;
  for (let m = 1; m <= months; m++) {
    const interest = balance * i;
    const principal = Math.min(payment - interest, balance);
    balance -= principal;
    principalYear += principal;
    interestYear += interest;
    if (m % 12 === 0 || m === months) {
      schedule.push({ year: Math.ceil(m / 12), principalPaid: principalYear, interestPaid: interestYear, balance: Math.max(balance, 0) });
      principalYear = 0;
      interestYear = 0;
    }
  }
  const totalPaid = payment * months;
  return {
    loan,
    loanToValue: price > 0 ? loan / price : NaN,
    payment,
    totalPaid,
    totalInterest: totalPaid - loan,
    schedule,
  };
}

export interface SavingsGoalResult {
  /** Monthly saving needed (0 when current savings alone reach the goal). */
  monthly: number;
  /** Value of current savings at the deadline, with no new deposits. */
  currentGrows: number;
  totalDeposits: number;
  growth: number;
  onTrack: boolean;
}

/** Monthly deposit (end of month) needed to reach `goal` in `years` at an effective annual return. */
export function savingsGoal(goal: number, current: number, years: number, annualReturn: number): SavingsGoalResult {
  const n = Math.round(years * 12);
  const i = monthlyRateFromEffective(annualReturn);
  const currentGrows = current * (1 + i) ** n;
  const gap = goal - currentGrows;
  if (gap <= 0) {
    return { monthly: 0, currentGrows, totalDeposits: 0, growth: currentGrows - current, onTrack: true };
  }
  const factor = i === 0 ? n : ((1 + i) ** n - 1) / i;
  const monthly = gap / factor;
  const totalDeposits = monthly * n;
  return { monthly, currentGrows, totalDeposits, growth: goal - current - totalDeposits, onTrack: false };
}

export interface InflationResult {
  /** Cost after `years` of a basket that costs `amount` today. */
  futureCost: number;
  /** What `amount` will buy after `years`, in today's money. */
  realValue: number;
  /** Share of purchasing power lost. */
  purchasingPowerLoss: number;
  /** Real annual return of savings earning `nominalReturn` (Fisher relation). */
  realReturn: number;
  /** Savings value after `years` at `nominalReturn`, in today's money. */
  savingsRealValue: number;
}

export function inflation(amount: number, annualInflation: number, years: number, nominalReturn = 0): InflationResult {
  const factor = (1 + annualInflation) ** years;
  return {
    futureCost: amount * factor,
    realValue: amount / factor,
    purchasingPowerLoss: 1 - 1 / factor,
    realReturn: (1 + nominalReturn) / (1 + annualInflation) - 1,
    savingsRealValue: (amount * (1 + nominalReturn) ** years) / factor,
  };
}

export interface ReturnResult {
  totalReturn: number;
  cagr: number;
  gain: number;
  /** Years to double at the CAGR: rule of 72 and exact value. */
  doublingRule72: number;
  doublingExact: number;
}

/** Total and annualized return; `income` is dividends or interest received and not reinvested. */
export function investmentReturn(start: number, end: number, years: number, income = 0): ReturnResult {
  const gain = end + income - start;
  const totalReturn = gain / start;
  const cagr = (1 + totalReturn) ** (1 / years) - 1;
  return {
    totalReturn,
    cagr,
    gain,
    doublingRule72: cagr > 0 ? 72 / (cagr * 100) : NaN,
    doublingExact: cagr > 0 ? Math.log(2) / Math.log(1 + cagr) : NaN,
  };
}

export interface EmergencyResult {
  monthlyEssentials: number;
  target: number;
  gap: number;
  /** Months needed to close the gap at `monthlySaving` (NaN when no saving is entered). */
  monthsToTarget: number;
}

export function emergencyFund(expenses: number[], months: number, current: number, monthlySaving = 0): EmergencyResult {
  const monthlyEssentials = expenses.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0);
  const target = monthlyEssentials * months;
  const gap = Math.max(target - current, 0);
  return {
    monthlyEssentials,
    target,
    gap,
    monthsToTarget: gap === 0 ? 0 : monthlySaving > 0 ? Math.ceil(gap / monthlySaving) : NaN,
  };
}

/** Formatting helpers (en-US conventions, euro amounts as in the style guide). */
const eur2 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2 });
const eur0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
export const formatEur = (v: number, decimals = 2) => (decimals === 0 ? eur0 : eur2).format(v);
export const formatPct = (v: number, decimals = 2) =>
  `${(v * 100).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}%`;
