import { applySlabs } from './taxEngine';
import { 
  NEW_REGIME_SLABS, OLD_REGIME_SLABS_BELOW60, OLD_REGIME_SLABS_SENIOR, 
  OLD_REGIME_SLABS_SUPER_SENIOR, STANDARD_DEDUCTION_NEW, STANDARD_DEDUCTION_OLD,
  REBATE_87A_NEW_INCOME_LIMIT, REBATE_87A_NEW_MAX, REBATE_87A_OLD_INCOME_LIMIT, REBATE_87A_OLD_MAX,
  CESS_RATE, MARGINAL_RELIEF_THRESHOLD
} from './constants';

export function computeSimpleTax(data) {
  const gross = Number(data.grossIncome) || 0;
  const d80C = Math.min(Number(data.d80c) || 0, 150000); // hard cap 80C
  const d80D = Number(data.d80d) || 0;
  const hra = Number(data.hra) || 0;
  const otherDeductions = Number(data.other) || 0;
  const age = data.age || 'below60';

  // New Regime
  const taxableNew = Math.max(0, gross - STANDARD_DEDUCTION_NEW);
  const slabTaxNew = applySlabs(taxableNew, NEW_REGIME_SLABS);
  const rebateNew = (taxableNew <= REBATE_87A_NEW_INCOME_LIMIT) ? Math.min(slabTaxNew, REBATE_87A_NEW_MAX) : 0;
  const taxAfterRebateNewRaw = slabTaxNew - rebateNew;
  const excessNew = taxableNew - MARGINAL_RELIEF_THRESHOLD;
  const marginalReliefNew = (taxableNew > MARGINAL_RELIEF_THRESHOLD && rebateNew === 0 && taxAfterRebateNewRaw > excessNew) 
    ? taxAfterRebateNewRaw - excessNew : 0;
  const taxAfterRebateNew = Math.max(0, taxAfterRebateNewRaw - marginalReliefNew);
  const cessNew = Math.round(taxAfterRebateNew * CESS_RATE);
  const totalTaxNew = taxAfterRebateNew + cessNew;

  // Old Regime
  const totalDeductionsOld = STANDARD_DEDUCTION_OLD + d80C + d80D + hra + otherDeductions;
  const taxableOld = Math.max(0, gross - totalDeductionsOld);
  
  let oldSlabs = OLD_REGIME_SLABS_BELOW60;
  if (age === 'senior') oldSlabs = OLD_REGIME_SLABS_SENIOR;
  if (age === 'superSenior') oldSlabs = OLD_REGIME_SLABS_SUPER_SENIOR;
  
  const slabTaxOld = applySlabs(taxableOld, oldSlabs);
  const isSuperSenior = age === 'superSenior';
  const rebateOld = (!isSuperSenior && taxableOld <= REBATE_87A_OLD_INCOME_LIMIT) ? Math.min(slabTaxOld, REBATE_87A_OLD_MAX) : 0;
  const taxAfterRebateOld = Math.max(0, slabTaxOld - rebateOld);
  const cessOld = Math.round(taxAfterRebateOld * CESS_RATE);
  const totalTaxOld = taxAfterRebateOld + cessOld;

  const savings = Math.abs(totalTaxNew - totalTaxOld);
  const recommended = totalTaxNew <= totalTaxOld ? 'new' : 'old';

  return {
    grossIncome: gross,
    newRegime: {
      totalDeductions: STANDARD_DEDUCTION_NEW,
      taxableIncome: taxableNew,
      incomeTax: taxAfterRebateNew,
      cess: cessNew,
      totalTax: totalTaxNew
    },
    oldRegime: {
      totalDeductions: totalDeductionsOld,
      taxableIncome: taxableOld,
      incomeTax: taxAfterRebateOld,
      cess: cessOld,
      totalTax: totalTaxOld
    },
    recommended,
    savings
  };
}
