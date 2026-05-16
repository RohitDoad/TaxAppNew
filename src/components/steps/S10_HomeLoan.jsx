import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S10_HomeLoan(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const isValid = data.hasHomeLoan === false || (data.hasHomeLoan === true && data.loanOwnership !== null && (data.loanOwnership === 'other' || Number(data.homeLoanInterest) > 0));

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">🏡</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Home Loan</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-2">
        Do you have a home loan for a house you currently live in?
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Home loan interest reduces taxable income under old regime only.<br/>
        <span className="text-xs text-gray-400 block mt-1">Section 24(b) — max ₹2,00,000 for self-occupied property</span>
      </p>

      <div className="space-y-4 mb-8">
        <div className="flex gap-3">
          <button
            onClick={() => update({ hasHomeLoan: true })}
            className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasHomeLoan === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
          >
            Yes
          </button>
          <button
            onClick={() => update({ hasHomeLoan: false, loanOwnership: null, homeLoanInterest: '' })}
            className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasHomeLoan === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
          >
            No
          </button>
        </div>

        {data.hasHomeLoan === true && (
          <div className="reveal space-y-5 pt-4 border-t border-gray-100">
            <fieldset>
              <legend className="block text-sm font-semibold text-gray-900 mb-3">
                Is this loan in your name? <span className="text-red-600">*</span>
              </legend>
              <div className="space-y-2">
                {[
                  { value: 'own', label: 'In my name only' },
                  { value: 'joint', label: 'Joint with spouse or co-borrower' },
                  { value: 'other', label: "In someone else's name" }
                ].map(opt => (
                  <label key={opt.value} className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${data.loanOwnership === opt.value ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'}`}>
                    <div className="flex items-center justify-between">
                      <span className={`font-semibold text-sm ${data.loanOwnership === opt.value ? 'text-indigo-900' : 'text-gray-900'}`}>{opt.label}</span>
                      <input 
                        type="radio" 
                        name="loanOwnership" 
                        value={opt.value}
                        checked={data.loanOwnership === opt.value}
                        onChange={(e) => update({ loanOwnership: e.target.value, homeLoanInterest: '' })}
                        className="sr-only"
                      />
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${data.loanOwnership === opt.value ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'}`}>
                        {data.loanOwnership === opt.value && <div className="w-2 h-2 rounded-full bg-white"></div>}
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </fieldset>

            {data.loanOwnership === 'other' && (
              <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-sm reveal">
                <strong>You cannot claim this deduction.</strong> To claim a home loan interest deduction under Section 24(b), you must be both an owner of the property and a borrower of the loan.
              </div>
            )}

            {(data.loanOwnership === 'own' || data.loanOwnership === 'joint') && (
              <div className="reveal space-y-1.5 p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl">
                <NumberInput
                  id="homeLoanInterest"
                  label="How much interest did you pay on this home loan last year?"
                  value={data.homeLoanInterest}
                  onChange={(val) => update({ homeLoanInterest: val })}
                  hint={data.loanOwnership === 'joint' ? "Enter only your share — typically 50% of total interest. Each co-borrower can claim up to ₹2,00,000." : "Cap: ₹2,00,000. Check your bank's home loan interest certificate."}
                  required
                />
              </div>
            )}
          </div>
        )}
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
          { q: "What if the loan is in my father's name but I pay the EMI?", a: "You cannot claim the tax benefit. You must be a co-borrower on the loan and a co-owner of the property to claim the deduction." },
          { q: "Where do I enter the Principal repayment?", a: "The principal portion of your EMI goes under Section 80C. You can go back to the previous step '80C Investments' to enter it there." },
          { q: "What if the house is still under construction?", a: "You cannot claim the home loan interest deduction for an under-construction property. You can only start claiming it in 5 equal installments after construction is complete." },
          { q: "Can I claim both HRA and Home Loan deduction?", a: "Yes! If you are paying rent in the city you work, but own a house in another city (or if you can prove you cannot live in your own house due to work), you can claim both." }
        ]}
      />
    </StepWrapper>
  );
}
