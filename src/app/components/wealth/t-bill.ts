export interface TBillInput {
  /** Amount paid back at maturity, in naira. */
  faceValue: number;
  /** Quoted discount rate, as a percentage (e.g. 18.5). */
  discountRatePct: number;
  /** Days to maturity (91, 182 or 364 for Nigerian T-bills). */
  tenorDays: number;
  /** Expected yearly fall in the naira against the dollar, as a percentage. Scaled to the tenor. */
  nairaWeakeningPct: number;
}

export interface TBillResult {
  /** What you pay today. */
  price: number;
  /** Naira earned: face value minus price. */
  interest: number;
  /** Return over the holding period, as a fraction. */
  periodReturn: number;
  /** Annualised true yield, as a fraction. */
  trueYield: number;
  /** Return over the period measured in dollars, as a fraction. */
  dollarPeriodReturn: number;
}

/**
 * Nigerian T-bills are quoted on a discount basis with a 365-day year:
 * price = face × (1 − rate × days / 365). The true (annualised) yield is the
 * interest earned relative to what you actually paid.
 * Returns null when the inputs can't describe a real bill.
 */
export function calculateTBill(input: TBillInput): TBillResult | null {
  const { faceValue, discountRatePct, tenorDays, nairaWeakeningPct } = input;
  const rate = discountRatePct / 100;
  const yearlyWeakening = nairaWeakeningPct / 100;

  if (!(faceValue > 0) || !(rate > 0) || !(tenorDays > 0) || !(yearlyWeakening > -1)) {
    return null;
  }

  const price = faceValue * (1 - (rate * tenorDays) / 365);
  if (price <= 0) {
    return null;
  }

  // Compound the yearly rate down to the bill's tenor.
  const weakening = Math.pow(1 + yearlyWeakening, tenorDays / 365) - 1;
  const interest = faceValue - price;
  const periodReturn = interest / price;

  return {
    price,
    interest,
    periodReturn,
    trueYield: (periodReturn * 365) / tenorDays,
    dollarPeriodReturn: (1 + periodReturn) / (1 + weakening) - 1,
  };
}
