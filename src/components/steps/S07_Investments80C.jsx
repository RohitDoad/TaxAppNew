import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

const OPTIONS_80C = [
  { id: 'epf', label: 'Employee Provident Fund (EPF)', desc: 'Your contribution only. Usually 12% of basic.' },
  { id: 'elss', label: 'ELSS Mutual Funds', desc: 'Tax saving mutual funds with 3-year lock-in.' },
  { id: 'lic', label: 'Life Insurance Premium', desc: 'Term life, endowment, or ULIP premiums.' },
  { id: 'ppf', label: 'Public Provident Fund (PPF)', desc: 'Investment in PPF account.' },
  { id: 'homeLoanPrincipal', label: 'Home Loan Principal', desc: 'Principal repayment part of your EMI.' },
  { id: 'tuition', label: 'Children\'s Tuition Fee', desc: 'For up to 2 children. School/college fees.' },
  { id: 'nsc', label: 'NSC / Tax Saving FD', desc: '5-year fixed deposits, post office certificates.' },
];

export default function S07_Investments80C(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const toggleItem = (id) => {
    let newItems = [...data.has80CItems];
    if (newItems.includes(id)) {
      newItems = newItems.filter(i => i !== id);
      update({
        has80CItems: newItems,
        investments80C: { ...data.investments80C, [id]: '' }
      });
    } else {
      newItems.push(id);
      update({ has80CItems: newItems });
    }
  };

  const handleValChange = (id, val) => {
    update({ investments80C: { ...data.investments80C, [id]: val } });
  };

  const isValid = true; 

  const total80C = data.has80CItems.reduce((acc, id) => acc + (Number(data.investments80C[id]) || 0), 0);

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">📈</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Section 80C</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-2">
        Do you invest in any of these?
      </h1>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-500 max-w-sm">
          Select all that apply. Under the old tax regime, you can claim a maximum deduction of ₹1.5 Lakhs combined across these.
        </p>
        <ConfusedLink faqRef={faqRef} label="What is 80C?" />
      </div>

      <div className="space-y-3 mb-6">
        {OPTIONS_80C.map(opt => {
          const isSelected = data.has80CItems.includes(opt.id);
          return (
            <div key={opt.id} className={`rounded-xl border-2 transition-all ${isSelected ? 'border-indigo-600 bg-indigo-50/30' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
              <label className="flex items-start gap-3 p-4 cursor-pointer">
                <div className="relative flex items-center justify-center w-5 h-5 mt-0.5 shrink-0">
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={isSelected}
                    onChange={() => toggleItem(opt.id)}
                  />
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${isSelected ? 'bg-indigo-600 border-indigo-600' : 'border-gray-300 bg-white'}`}>
                    {isSelected && (
                      <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                </div>
                <div>
                  <h3 className={`text-sm font-semibold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>{opt.label}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{opt.desc}</p>
                </div>
              </label>

              {isSelected && (
                <div className="px-4 pb-4 pt-1 reveal">
                  <div className="ml-8 border-l-2 border-indigo-100 pl-4">
                    <NumberInput
                      id={`amt-${opt.id}`}
                      label="Amount invested per year"
                      value={data.investments80C[opt.id]}
                      onChange={(val) => handleValChange(opt.id, val)}
                      placeholder="e.g. 50000"
                      required
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {total80C > 0 && (
        <div className="reveal px-4 py-3 mb-8 bg-indigo-50 border border-indigo-200 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-indigo-900 block">Total 80C Investment:</span>
            {total80C > 150000 && <span className="text-[10px] text-indigo-600 font-medium">Capped at ₹1,50,000 for tax purposes</span>}
          </div>
          <span className={`text-lg font-black ${total80C > 150000 ? 'text-indigo-900' : 'text-indigo-700'}`}>
            ₹{(total80C).toLocaleString('en-IN')}
          </span>
        </div>
      )}

      <button 
        onClick={goNext}
        disabled={!isValid}
        className={`w-full font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          isValid 
            ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-indigo-200 focus:ring-indigo-500' 
            : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
        }`}
      >
        Continue →
      </button>

      <CommonQuestions 
        ref={faqRef}
        questions={[
          { q: "What is Section 80C?", a: "It's the most popular tax-saving section under the Old Tax Regime. It allows you to reduce your taxable income by up to ₹1,50,000 by investing in specific instruments like PF, ELSS, Life Insurance, etc." },
          { q: "Does the New Regime allow 80C?", a: "No. If you opt for the new tax regime, none of your 80C investments will give you tax breaks." },
          { q: "Where can I find my EPF contribution?", a: "Check your salary slip. Look for the 'PF' or 'EPF' deduction. Multiply the monthly deduction by 12 to get the annual amount. Do not include your employer's contribution here." },
          { q: "What if my total is above ₹1.5L?", a: "You can invest as much as you want, but the government will only consider a maximum of ₹1,50,000 for tax deduction purposes." }
        ]}
      />
    </StepWrapper>
  );
}
