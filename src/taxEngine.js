import {
  STANDARD_DEDUCTION_NEW, STANDARD_DEDUCTION_OLD, PROF_TAX_CAP, EMPLOYER_NPS_PCT_OF_BASIC,
  CAP_80C, CAP_80CCD1B, CAP_80D_SELF_BELOW60, CAP_80D_SELF_ABOVE60, CAP_80D_PARENTS_BELOW60,
  CAP_80D_PARENTS_ABOVE60, CAP_24B, CAP_80TTA, CAP_80TTB, REBATE_87A_NEW_INCOME_LIMIT,
  REBATE_87A_NEW_MAX, MARGINAL_RELIEF_THRESHOLD, REBATE_87A_OLD_INCOME_LIMIT,
  REBATE_87A_OLD_MAX, CESS_RATE, HRA_METRO_PCT, HRA_NONMETRO_PCT, NEW_REGIME_SLABS, getOldSlabs
} from './constants';
import { toNum, calc80CTotal } from './utils';

function n(val) {
  const num = Number(val);
  return isNaN(num) ? 0 : num;
}

export function applySlabs(income, slabs) {
  if (income <= 0) return 0;
  let tax = 0, prev = 0;
  for (const { upTo, rate } of slabs) {
    if (upTo === null) { tax += (income - prev) * rate; break; }
    if (income <= upTo) { tax += (income - prev) * rate; break; }
    tax += (upTo - prev) * rate;
    prev = upTo;
  }
  return Math.round(tax);
}

export function calculateGrossIncome(data) {
  const takeHome = n(data.takeHomeSalaryMonthly) * 12;
  const bonus = (data.hasBonus && n(data.bonus) > 0) ? n(data.bonus) : 0;
  const fdInterest = (data.hasOtherIncome && n(data.fdInterest) > 0) ? n(data.fdInterest) : 0;
  const savingsInterest = (data.hasOtherIncome && n(data.savingsInterest) > 0) ? n(data.savingsInterest) : 0;
  return takeHome + bonus + fdInterest + savingsInterest;
}

export function calculateHRAExemption(data) {
  if (!data.paysRent || !data.hasHRA || n(data.hraMonthly) <= 0) return 0;
  
  const annualBasic = n(data.basicSalaryMonthly) * 12;
  const annualHRAReceived = n(data.hraMonthly) * 12;
  const annualRentPaid = n(data.monthlyRent) * 12;
  
  const condition1 = annualHRAReceived;
  const hraPct = data.cityType === 'metro' ? HRA_METRO_PCT : HRA_NONMETRO_PCT;
  const condition2 = hraPct * annualBasic;
  const condition3 = annualRentPaid - (0.10 * annualBasic);
  
  return Math.max(0, Math.min(condition1, condition2, condition3));
}

export function calculateNewRegimeTax(data, grossIncome) {
  const annualBasic = n(data.basicSalaryMonthly) * 12;
  const employerNPS = data.hasEmployerNPS ? Math.min(n(data.employerNPS), EMPLOYER_NPS_PCT_OF_BASIC * annualBasic) : 0;
  
  const taxableIncome = Math.max(0, grossIncome - STANDARD_DEDUCTION_NEW - employerNPS);
  const slabTax = applySlabs(taxableIncome, NEW_REGIME_SLABS);
  
  const rebate = (taxableIncome <= REBATE_87A_NEW_INCOME_LIMIT) ? Math.min(slabTax, REBATE_87A_NEW_MAX) : 0;
  const taxAfterRebateRaw = slabTax - rebate;
  
  const excess = taxableIncome - MARGINAL_RELIEF_THRESHOLD;
  const marginalRelief = (taxableIncome > MARGINAL_RELIEF_THRESHOLD && rebate === 0 && taxAfterRebateRaw > excess) 
    ? taxAfterRebateRaw - excess 
    : 0;
    
  const taxAfterRebate = Math.max(0, taxAfterRebateRaw - marginalRelief);
  const cess = Math.round(taxAfterRebate * CESS_RATE);
  const totalTax = taxAfterRebate + cess;
  
  return {
    grossIncome,
    taxableIncome,
    standardDeduction: STANDARD_DEDUCTION_NEW,
    professionalTaxDeduction: 0,
    hraExemption: 0,
    deduction80C: 0,
    deduction80D: 0,
    deductionPersonalNPS: 0,
    employerNPSDeduction: employerNPS,
    deductionHomeLoanInterest: 0,
    deduction80TTA_TTB: 0,
    slabTax,
    rebate,
    marginalRelief,
    cess,
    totalTax
  };
}

export function calculateOldRegimeTax(data, grossIncome) {
  const ageGroup = data.ageGroup || 'below60';
  const annualBasic = n(data.basicSalaryMonthly) * 12;
  
  const profTax = data.hasProfTax ? Math.min(n(data.professionalTax), PROF_TAX_CAP) : 0;
  const hraExemption = calculateHRAExemption(data);
  const d80C = Math.min(calc80CTotal(data), CAP_80C);
  
  let d80D = 0;
  if (data.hasSelfInsurance) {
    const capSelf = (ageGroup === 'senior' || ageGroup === 'superSenior') ? CAP_80D_SELF_ABOVE60 : CAP_80D_SELF_BELOW60;
    d80D += Math.min(n(data.selfInsurancePremium), capSelf);
  }
  if (data.hasParentInsurance) {
    const capParent = data.parentsAbove60 ? CAP_80D_PARENTS_ABOVE60 : CAP_80D_PARENTS_BELOW60;
    d80D += Math.min(n(data.parentInsurancePremium), capParent);
  }
  
  let homeLoanInterest = 0;
  if (data.hasHomeLoan && data.loanOwnership !== 'other') {
    homeLoanInterest = Math.min(n(data.homeLoanInterest), CAP_24B);
  }
  
  let savingsInterest = (data.hasOtherIncome && n(data.savingsInterest) > 0) ? n(data.savingsInterest) : 0;
  let fdInterest = (data.hasOtherIncome && n(data.fdInterest) > 0) ? n(data.fdInterest) : 0;
  let d80TTA_TTB = 0;
  if (ageGroup === 'senior' || ageGroup === 'superSenior') {
    d80TTA_TTB = Math.min(savingsInterest + fdInterest, CAP_80TTB);
  } else {
    d80TTA_TTB = Math.min(savingsInterest, CAP_80TTA);
  }
  
  const personalNPS = data.hasPersonalNPS ? Math.min(n(data.personalNPS), CAP_80CCD1B) : 0;
  const employerNPS = data.hasEmployerNPS ? Math.min(n(data.employerNPS), EMPLOYER_NPS_PCT_OF_BASIC * annualBasic) : 0;
  
  const totalDeductions = STANDARD_DEDUCTION_OLD + profTax + hraExemption + d80C + d80D + homeLoanInterest + d80TTA_TTB + personalNPS + employerNPS;
  
  const taxableIncome = Math.max(0, grossIncome - totalDeductions);
  const oldSlabs = getOldSlabs(ageGroup);
  const slabTax = applySlabs(taxableIncome, oldSlabs);
  
  const isSuperSenior = ageGroup === 'superSenior';
  const rebate = (!isSuperSenior && taxableIncome <= REBATE_87A_OLD_INCOME_LIMIT) ? Math.min(slabTax, REBATE_87A_OLD_MAX) : 0;
  const taxAfterRebate = Math.max(0, slabTax - rebate);
  
  const cess = Math.round(taxAfterRebate * CESS_RATE);
  const totalTax = taxAfterRebate + cess;
  
  return {
    grossIncome,
    taxableIncome,
    standardDeduction: STANDARD_DEDUCTION_OLD,
    professionalTaxDeduction: profTax,
    hraExemption,
    deduction80C: d80C,
    deduction80D: d80D,
    deductionPersonalNPS: personalNPS,
    employerNPSDeduction: employerNPS,
    deductionHomeLoanInterest: homeLoanInterest,
    deduction80TTA_TTB: d80TTA_TTB,
    slabTax,
    rebate,
    marginalRelief: 0,
    cess,
    totalTax
  };
}

export function compareRegimes(newResult, oldResult) {
  const newTotal = newResult.totalTax || 0;
  const oldTotal = oldResult.totalTax || 0;
  const savings = Math.abs(newTotal - oldTotal);
  const recommended = newTotal <= oldTotal ? 'new' : 'old';
  return { recommended, savings };
}

export function calculateTDSPosition(totalTax, tdsDeductedAmount) {
  if (tdsDeductedAmount > totalTax) return { type: 'refund', amount: tdsDeductedAmount - totalTax };
  if (tdsDeductedAmount < totalTax) return { type: 'payable', amount: totalTax - tdsDeductedAmount };
  return { type: 'settled', amount: 0 };
}

export function computeTax(data) {
  const grossIncome = calculateGrossIncome(data);
  const newRegime = calculateNewRegimeTax(data, grossIncome);
  const oldRegime = calculateOldRegimeTax(data, grossIncome);
  const { recommended, savings } = compareRegimes(newRegime, oldRegime);
  
  const activeTax = recommended === 'new' ? newRegime.totalTax : oldRegime.totalTax;
  
  const employerTDS = data.hasTDS ? n(data.tdsDeducted) : 0;
  const bankTDS = (data.hasOtherIncome && n(data.fdInterest) > 0) ? n(data.bankTDS) : 0;
  const totalTDS = employerTDS + bankTDS;
  
  const tds = calculateTDSPosition(activeTax, totalTDS);
  
  return {
    newRegime,
    oldRegime,
    recommended,
    savings,
    tds,
    tdsDeducted: totalTDS,
    employerTDS,
    bankTDS
  };
}
