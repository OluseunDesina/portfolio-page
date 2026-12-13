import { calculateTBill } from './t-bill';

describe('calculateTBill', () => {
  it('matches the worked example on the Wealth page (₦1m, 18.5%, 364 days)', () => {
    const r = calculateTBill({ faceValue: 1_000_000, discountRatePct: 18.5, tenorDays: 364, nairaWeakeningPct: 5 })!;

    expect(Math.round(r.price)).toBe(815_507);
    expect(Math.round(r.interest)).toBe(184_493);
    expect(r.trueYield * 100).toBeCloseTo(22.7, 1);
    expect(r.dollarPeriodReturn * 100).toBeCloseTo(16.8, 1);
  });

  it('gives a higher true yield than the discount rate for shorter bills too', () => {
    const r = calculateTBill({ faceValue: 500_000, discountRatePct: 17, tenorDays: 91, nairaWeakeningPct: 0 })!;

    expect(r.trueYield).toBeGreaterThan(0.17);
    expect(r.dollarPeriodReturn).toBeCloseTo(r.periodReturn, 10);
  });

  it('scales the yearly naira weakening down to the tenor', () => {
    const r = calculateTBill({ faceValue: 1_000_000, discountRatePct: 17, tenorDays: 91, nairaWeakeningPct: 5 })!;
    const periodWeakening = Math.pow(1.05, 91 / 365) - 1;

    expect(r.dollarPeriodReturn).toBeCloseTo((1 + r.periodReturn) / (1 + periodWeakening) - 1, 10);
    expect(r.dollarPeriodReturn).toBeGreaterThan(0);
  });

  it('rejects inputs that are not a real bill', () => {
    expect(calculateTBill({ faceValue: 0, discountRatePct: 18, tenorDays: 364, nairaWeakeningPct: 0 })).toBeNull();
    expect(calculateTBill({ faceValue: 1000, discountRatePct: 0, tenorDays: 364, nairaWeakeningPct: 0 })).toBeNull();
    expect(calculateTBill({ faceValue: 1000, discountRatePct: 150, tenorDays: 364, nairaWeakeningPct: 0 })).toBeNull();
    expect(calculateTBill({ faceValue: 1000, discountRatePct: NaN, tenorDays: 364, nairaWeakeningPct: 0 })).toBeNull();
  });
});
