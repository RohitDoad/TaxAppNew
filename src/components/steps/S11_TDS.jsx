import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S11_TDS(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const isValid = data.hasTDS === false || (data.hasTDS === true && Number(data.tdsDeducted) > 0);
  const showBankTDS = data.hasOtherIncome && Number(data.fdInterest) > 0;

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">🧾</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Almost done</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-6">
        Does your employer deduct income tax from your salary every month?
      </h1>

      <div className="space-y-6 mb-8">
        <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
          <h3 className="font-semibold text-blue-900 mb-2">How TDS works:</h3>
          <ul className="text-sm text-blue-800 space-y-2">
            <li className="flex gap-2"><span className="font-bold">1.</span> Your employer estimates your total tax for the year.</li>
            <li className="flex gap-2"><span className="font-bold">2.</span> They divide it by 12 and deduct it from your monthly salary.</li>
            <li className="flex gap-2"><span className="font-bold">3.</span> This is called TDS (Tax Deducted at Source).</li>
            <li className="flex gap-2"><span className="font-bold">4.</span> We need to know how much tax you've already paid to tell you if you'll get a refund!</li>
          </ul>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => update({ hasTDS: true })}
            className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasTDS === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
          >
            Yes, TDS is deducted
          </button>
          <button
            onClick={() => update({ hasTDS: false, tdsDeducted: '' })}
            className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasTDS === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
          >
            No TDS deducted
          </button>
        </div>

        {data.hasTDS === true && (
          <div className="reveal p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
            <NumberInput
              id="tdsDeducted"
              label="Total Employer TDS for the entire year"
              value={data.tdsDeducted}
              onChange={(val) => update({ tdsDeducted: val })}
              hint="Check your Form 16, or multiply your latest monthly TDS by 12."
              required
            />
          </div>
        )}

        {data.hasTDS === false && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-sm reveal">
            Got it. You will have to pay your entire tax liability (if any) as Self-Assessment Tax before filing your return.
          </div>
        )}

        {showBankTDS && (
          <div className="reveal p-4 bg-blue-50 border border-blue-100 rounded-xl mt-6">
            <h3 className="font-semibold text-blue-900 mb-1">Did your bank deduct tax (TDS) on your FD interest?</h3>
            <p className="text-xs text-blue-800 mb-4">Banks deduct 10% TDS if your FD interest exceeds ₹40,000 in a year (₹50,000 for Senior Citizens).</p>
            <NumberInput
              id="bankTDS"
              label="Total Bank TDS (Leave blank if none)"
              value={data.bankTDS}
              onChange={(val) => update({ bankTDS: val })}
              hint="Check your Form 26AS or Annual Information Statement (AIS)."
            />
          </div>
        )}
      </div>

      <button 
        onClick={goNext}
        disabled={!isValid}
        className={`w-full font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          isValid 
            ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white shadow-green-200 focus:ring-green-500' 
            : 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
        }`}
      >
        Calculate My Tax →
      </button>

      <CommonQuestions 
        ref={faqRef}
        questions={[
          { q: "What is Form 16?", a: "Form 16 is a certificate your employer gives you at the end of the year showing exactly how much salary was paid and how much tax (TDS) was deducted." },
          { q: "How do I estimate my yearly TDS?", a: "If your salary hasn't changed, look at your last month's payslip. Find the 'Income Tax' or 'TDS' deduction and multiply it by 12." },
          { q: "Why did my employer deduct less/more tax?", a: "Your employer deducts tax based on the investment proofs you submitted to them. If you make additional investments later, you can claim them when filing your return and get a refund." },
          { q: "What happens if I don't enter TDS here?", a: "The total tax calculated will still be perfectly accurate. We just won't be able to tell you if you'll receive a refund or have to pay a balance." }
        ]}
      />
    </StepWrapper>
  );
}
