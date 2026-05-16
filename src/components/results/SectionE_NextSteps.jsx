import { fmt } from '../../utils';

export default function SectionE_NextSteps({ results, data }) {
  if (!results) return null;
  const { recommended, newRegime, oldRegime } = results;

  const suggestions = [];

  if (recommended === 'new') {
    suggestions.push({
      title: "Opt for the New Regime with your employer",
      desc: "Inform your HR/Finance team to deduct TDS as per the New Tax Regime. You won't need to submit investment proofs like rent receipts or LIC premiums.",
      highlight: true
    });
  } else {
    suggestions.push({
      title: "Opt for the Old Regime & submit proofs",
      desc: "Inform your HR to deduct TDS as per the Old Regime. You must submit all your investment proofs (rent receipts, 80C, 80D) to them before the January deadline.",
      highlight: true
    });
  }

  const raw80C = data.has80CItems.reduce((acc, id) => acc + (Number(data.investments80C[id]) || 0), 0);
  if (recommended === 'old' && raw80C < 150000) {
    const gap = 150000 - raw80C;
    suggestions.push({
      title: `Max out your 80C limit (save more)`,
      desc: `You have ${fmt(gap)} left in your 80C limit. Investing this in ELSS, PPF, or Tax-saving FDs can further reduce your tax.`
    });
  }

  if (recommended === 'old' && !data.hasPersonalNPS) {
    suggestions.push({
      title: "Consider investing ₹50,000 in NPS",
      desc: "Under Section 80CCD(1B), you can get an extra ₹50,000 deduction by investing in the National Pension System, above your 80C limit."
    });
  }

  if (results.tds?.type === 'payable' && results.tds.amount >= 10000) {
    suggestions.push({
      title: "Pay Advance Tax soon",
      desc: `Since your balance due is ${fmt(results.tds.amount)} (≥ ₹10,000), you are liable to pay advance tax. Pay it before March 15 to avoid 1% per month interest penalty.`
    });
  }

  return (
    <div className="mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Recommended Next Steps</h3>
      <div className="space-y-3">
        {suggestions.map((sug, i) => (
          <div key={i} className={`p-4 rounded-xl border ${sug.highlight ? 'bg-indigo-50 border-indigo-200' : 'bg-white border-gray-200'}`}>
            <h4 className={`text-sm font-bold mb-1 ${sug.highlight ? 'text-indigo-900' : 'text-gray-900'}`}>{sug.title}</h4>
            <p className="text-xs text-gray-600 leading-relaxed">{sug.desc}</p>
          </div>
        ))}
      </div>
      <p className="text-[11px] text-gray-400 mt-4 leading-relaxed">
        These suggestions are general pointers based on your inputs — not personalised financial or tax advice. Every person's situation is different. Please consult a qualified Chartered Accountant or tax professional before making investment or filing decisions.
      </p>
    </div>
  );
}
