import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import FrequencyInput from '../FrequencyInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S09_OtherIncome(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const isValid = data.hasOtherIncome !== null;

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">💵</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Other Income</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-2">
        Did your bank pay you any interest this year?
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Interest from Fixed Deposits (FD) and Savings accounts is added to your income and taxed. Many people forget this. <ConfusedLink faqRef={faqRef} label="What counts as interest income?" />
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-sm text-sm">
          <span className="font-semibold text-gray-800">🏦 Fixed Deposit (FD)</span>
          <p className="text-xs text-gray-500 mt-1">Interest earned on money locked in an FD for 1–5 years...</p>
        </div>
        <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-sm text-sm">
          <span className="font-semibold text-gray-800">💳 Savings Account</span>
          <p className="text-xs text-gray-500 mt-1">The small interest your bank pays on the balance in your regular account...</p>
        </div>
      </div>

      <div className="space-y-4 mb-8">
        <div className="pt-4 border-t border-gray-100">
          <label className="block text-sm font-semibold text-gray-900 mb-3">
            Did you earn any interest from FDs or savings accounts in FY 2025-26? <span className="text-red-600">*</span>
          </label>
          <div className="flex gap-3">
            <button
              onClick={() => update({ hasOtherIncome: true })}
              className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasOtherIncome === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
            >
              Yes
            </button>
            <button
              onClick={() => update({ hasOtherIncome: false, fdInterest: '', savingsInterest: '' })}
              className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasOtherIncome === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
            >
              No
            </button>
          </div>

          {data.hasOtherIncome === true && (
            <div className="reveal space-y-4 mt-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
              <FrequencyInput
                id="fdInterest"
                label="Total FD Interest"
                value={data.fdInterest}
                onChange={(val) => update({ fdInterest: val })}
                hint="Add all FDs together. Enter 0 if you have no FDs."
              />
              <FrequencyInput
                id="savingsInterest"
                label="Total Savings Account Interest"
                value={data.savingsInterest}
                onChange={(val) => update({ savingsInterest: val })}
                hint="Usually a small amount. Check your annual bank statement. Enter 0 if negligible."
              />
              <p className="text-xs text-blue-700 mt-2">
                Tip: open your bank app → Statements → search for "Interest Credit" entries.
              </p>
            </div>
          )}
        </div>
      </div>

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
          { q: "Is FD interest taxable?", a: "Yes, fully taxable at your slab rate. However, Senior Citizens get a deduction up to ₹50,000 under Section 80TTB in the old tax regime." },
          { q: "Is Savings Account interest taxable?", a: "Yes, but you get a deduction up to ₹10,000 under Section 80TTA in the old tax regime (₹50,000 for Senior Citizens under 80TTB)." },
          { q: "What if my bank already deducted TDS?", a: "Enter the GROSS interest here. We will ask you about the TDS deducted in a later step so it can be subtracted from your final tax." },
          { q: "Do I include PPF interest?", a: "No. PPF interest is completely tax-free. Do not enter it here." },
          { q: "What if I don't know the exact amount?", a: "Enter a realistic estimate for now to see which regime is better. You can check your actual statements when filing." }
        ]}
      />
    </StepWrapper>
  );
}
