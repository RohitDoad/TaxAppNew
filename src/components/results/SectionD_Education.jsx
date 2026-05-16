import { useState } from 'react';
import { fmt } from '../../utils';

function EdRow({ what, taxName, treatment }) {
  return (
    <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></div>
        <div className="text-sm font-semibold text-gray-800">{what}</div>
        <div className="text-[10px] bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded font-medium">{taxName}</div>
      </div>
      <div className="text-xs text-gray-600 leading-relaxed ml-3.5">
        {treatment}
      </div>
    </div>
  );
}

export default function SectionD_Education({ results, data }) {
  const [open, setOpen] = useState(false);
  if (!results) return null;

  const rows = [];

  rows.push({
    what: "Salary income",
    taxName: "Income from Salary",
    treatment: "Your take-home salary and basic pay form the base of your taxable income in both regimes."
  });

  if (data.hasHRA && Number(data.hraMonthly) > 0) {
    const isPayingRent = data.paysRent && Number(data.monthlyRent) > 0;
    rows.push({
      what: "HRA from your company",
      taxName: "Section 10(13A)",
      treatment: isPayingRent 
        ? `Because you pay rent, part of your HRA is tax-free in the old regime. We calculated an exemption of ${fmt(results.oldRegime.deductionHRA)} based on the government's formula.`
        : "You receive HRA but don't pay rent. This makes the entire HRA amount fully taxable in both regimes."
    });
  }

  if (data.hasBonus && Number(data.bonus) > 0) {
    rows.push({
      what: "Bonus / incentive",
      taxName: "Income from Salary",
      treatment: "Fully taxable in both regimes. It's added straight to your gross income."
    });
  }

  if (data.hasOtherIncome && Number(data.fdInterest) > 0) {
    rows.push({
      what: "FD interest",
      taxName: "Income from Other Sources",
      treatment: data.ageGroup !== 'below60'
        ? "Added to your income, but as a Senior Citizen you get a deduction up to ₹50,000 under Section 80TTB in the old regime."
        : "Fully added to your taxable income. There is no deduction for FD interest if you are below 60."
    });
  }

  if (data.hasOtherIncome && Number(data.savingsInterest) > 0) {
    rows.push({
      what: "Savings account interest",
      taxName: data.ageGroup !== 'below60' ? "Section 80TTB" : "Section 80TTA",
      treatment: data.ageGroup !== 'below60'
        ? "Covered under the ₹50,000 Section 80TTB limit in the old regime."
        : "Added to your income, but you get a deduction up to ₹10,000 under Section 80TTA in the old regime."
    });
  }

  rows.push({
    what: "Standard deduction",
    taxName: "Section 16(ia)",
    treatment: "Auto-applied. The government gives a flat ₹75,000 deduction in the new regime, and ₹50,000 in the old regime."
  });

  if (data.hasProfTax && Number(data.professionalTax) > 0) {
    rows.push({
      what: "Professional tax",
      taxName: "Section 16(iii)",
      treatment: `Old regime only. You get a deduction of ${fmt(results.oldRegime.professionalTaxDeduction)} (capped at ₹2,500/year).`
    });
  }

  if (data.has80CItems && data.has80CItems.length > 0) {
    const rawTotal = data.has80CItems.reduce((acc, id) => acc + (Number(data.investments80C[id]) || 0), 0);
    rows.push({
      what: "80C investments (EPF, LIC, PPF, etc)",
      taxName: "Section 80C",
      treatment: `You entered a total of ${fmt(rawTotal)}. For the old regime, we capped the deduction at ₹1,50,000 as per tax laws. Not applicable in the new regime.`
    });
  }

  if (data.hasPersonalNPS && Number(data.personalNPS) > 0) {
    rows.push({
      what: "Your personal NPS investment",
      taxName: "Section 80CCD(1B)",
      treatment: `Old regime only. We applied a deduction of ${fmt(results.oldRegime.deductionPersonalNPS)} (capped at ₹50,000). This is over and above the 80C limit.`
    });
  }

  if (data.hasEmployerNPS && Number(data.employerNPS) > 0) {
    rows.push({
      what: "Employer's NPS contribution",
      taxName: "Section 80CCD(2)",
      treatment: `Available in BOTH regimes! We added it to your gross income, then deducted ${fmt(results.newRegime.deductionEmployerNPS)} (capped at 14% of basic salary).`
    });
  }

  if (data.hasSelfInsurance || data.hasParentInsurance) {
    rows.push({
      what: "Health insurance premium",
      taxName: "Section 80D",
      treatment: `Old regime only. We calculated a total deduction of ${fmt(results.oldRegime.deduction80D)} based on the premiums you pay and the age group rules for yourself and your parents.`
    });
  }

  if (data.hasHomeLoan && data.loanOwnership !== 'other' && Number(data.homeLoanInterest) > 0) {
    rows.push({
      what: "Home loan interest",
      taxName: "Section 24(b)",
      treatment: `Old regime only. We applied a deduction of ${fmt(results.oldRegime.deductionHomeLoanInterest)} (capped at ₹2,00,000 for self-occupied property).`
    });
  }

  rows.push({
    what: "Government tax rebate",
    taxName: "Section 87A",
    treatment: "A special zero-tax rebate. New regime: applies if income ≤ ₹12L (max ₹60K). Old regime: applies if income ≤ ₹5L (max ₹12.5K)."
  });

  rows.push({
    what: "4% Health & Education Cess",
    taxName: "Finance Act",
    treatment: "Applied to your final tax amount after rebate in both regimes. It's essentially a tax on your tax."
  });

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white mb-6">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 flex items-center justify-between text-sm font-semibold text-gray-700 transition-colors"
      >
        <span>How did we calculate this?</span>
        <svg className={`w-4 h-4 text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
      </button>

      {open && (
        <div className="px-4 pb-4">
          <p className="text-xs text-gray-500 mt-3 mb-4">Only items that apply to you are shown here based on your inputs.</p>
          <div className="space-y-2.5">
            {rows.map((row, i) => <EdRow key={i} {...row} />)}
          </div>
        </div>
      )}
    </div>
  );
}
