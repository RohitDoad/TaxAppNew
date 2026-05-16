import { fmt } from '../../utils';

export default function SectionA_Verdict({ results, data }) {
  if (!results) return null;
  const { recommended, savings, newRegime, oldRegime } = results;
  const isNew = recommended === 'new';
  const other = isNew ? 'Old' : 'New';

  const getVerdictSentence = () => {
    if (isNew && newRegime.totalTax === 0) {
      return "Your income falls under ₹12.75 lakh. Under the new regime you pay zero tax this year. No investments needed, no paperwork required.";
    }
    if (savings < 5000) {
      return `It's close — just ${fmt(savings)} difference. ${isNew ? 'New' : 'Old'} Regime edges out. But if your deductions change next year, revisit this calculation.`;
    }
    if (isNew) {
      const totalOldDeductions = newRegime.grossIncome - oldRegime.taxableIncome;
      return `Even with ${fmt(totalOldDeductions)} in deductions under the old regime, the new regime's lower slab rates still save you more money this year.`;
    }
    
    // Old regime wins
    const reasons = [];
    if (data.paysRent && data.hasHRA && data.hraMonthly) reasons.push("HRA exemption");
    if (data.has80CItems.length > 0) reasons.push("80C investments");
    if (data.hasSelfInsurance || data.hasParentInsurance) reasons.push("health insurance premium");
    if (data.hasHomeLoan && data.homeLoanInterest) reasons.push("home loan interest");
    if (data.hasPersonalNPS && data.personalNPS) reasons.push("NPS contribution");
    
    let reasonText = "Your deductions bring";
    if (reasons.length > 0) {
      if (reasons.length === 1) {
        reasonText = `Your ${reasons[0]} brings`;
      } else if (reasons.length === 2) {
        reasonText = `Your ${reasons[0]} and ${reasons[1]} bring`;
      } else {
        reasonText = `Your ${reasons.slice(0, -1).join(', ')}, and ${reasons[reasons.length - 1]} bring`;
      }
    }
    return `${reasonText} your taxable income down significantly. The deductions outweigh the new regime's lower rates in your case.`;
  };

  return (
    <div className={`rounded-2xl p-6 ${isNew ? 'bg-indigo-600' : 'bg-emerald-600'} shadow-lg mb-6`}>
      <div className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1 mb-4 ${isNew ? 'bg-indigo-500 text-indigo-100' : 'bg-emerald-500 text-emerald-100'}`}>
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
        Recommended for you
      </div>
      
      <h2 className="text-xl font-bold text-white mb-1">{isNew ? 'New Tax Regime' : 'Old Tax Regime'}</h2>
      
      <div className="mb-4">
        {(isNew && newRegime.totalTax === 0) ? (
          <div>
            <div className="text-4xl font-black text-white">₹0 tax</div>
            <div className={`text-sm ${isNew ? 'text-indigo-200' : 'text-emerald-200'}`}>You pay zero tax this year</div>
          </div>
        ) : (
          <div>
            <div className={`text-xs font-medium uppercase tracking-wide mb-1 ${isNew ? 'text-indigo-200' : 'text-emerald-200'}`}>You save</div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black text-white">{fmt(savings)}</span>
              <span className={`text-sm ${isNew ? 'text-indigo-200' : 'text-emerald-200'}`}>compared to the {other} regime</span>
            </div>
          </div>
        )}
      </div>

      <div className={`rounded-xl p-4 ${isNew ? 'bg-indigo-700/60' : 'bg-emerald-700/60'}`}>
        <p className="text-sm text-white leading-relaxed">{getVerdictSentence()}</p>
      </div>
    </div>
  );
}
