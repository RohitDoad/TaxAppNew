import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import FrequencyInput from '../FrequencyInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S06_StandardDeductions(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const isValid = true; // All fields here are optional/boolean toggles

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">💼</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Employer Deductions</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-2">
        Does your employer deduct these from your salary?
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        Check your payslip. These are common deductions made by your employer before you get your take-home pay.
      </p>

      <div className="space-y-4 mb-8">
        
        {/* Professional Tax Toggle */}
        <div className={`p-4 rounded-xl border-2 transition-all ${data.hasProfTax ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
          <div className="flex items-start justify-between">
            <div className="pr-4">
              <h3 className="font-semibold text-gray-900 text-sm">Professional Tax (PT)</h3>
              <p className="text-xs text-gray-500 mt-1">Usually ₹200/month deducted by your employer depending on your state.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={data.hasProfTax}
                onChange={(e) => update({ hasProfTax: e.target.checked, professionalTax: e.target.checked ? 2500 : '' })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          
          {data.hasProfTax && (
            <div className="mt-4 pt-4 border-t border-indigo-100 reveal">
              <FrequencyInput
                id="profTax"
                label="Total professional tax paid in the year"
                value={data.professionalTax}
                onChange={(val) => update({ professionalTax: val })}
                hint="Max allowed is ₹2,500/year"
              />
            </div>
          )}
        </div>

        {/* Employer NPS Toggle */}
        <div className={`p-4 rounded-xl border-2 transition-all ${data.hasEmployerNPS ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
          <div className="flex items-start justify-between">
            <div className="pr-4">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-gray-900 text-sm">Employer NPS</h3>
                <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-md">New Regime Benefit</span>
              </div>
              <p className="text-xs text-gray-500 mt-1">Does your employer contribute to your National Pension System account? <ConfusedLink faqRef={faqRef} label="Read more" /></p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={data.hasEmployerNPS}
                onChange={(e) => update({ hasEmployerNPS: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>

          {data.hasEmployerNPS && (
            <div className="mt-4 pt-4 border-t border-indigo-100 reveal">
              <FrequencyInput
                id="employerNPS"
                label="Employer's NPS contribution"
                value={data.employerNPS}
                onChange={(val) => update({ employerNPS: val })}
                hint="Under Section 80CCD(2). Capped at 14% of Basic Salary."
              />
            </div>
          )}
        </div>

        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg border border-gray-100">
          <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div className="text-xs text-gray-500 leading-relaxed">
            <strong className="text-gray-700">What about Standard Deduction?</strong><br/>
            You don't need to enter the ₹75,000 standard deduction. We apply it automatically to both tax regimes.
          </div>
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
          { q: "What is Professional Tax?", a: "It is a tax levied by state governments. It's usually around ₹200 per month. If your employer deducts this, it is tax-deductible under the old tax regime. It is capped at ₹2,500 per year." },
          { q: "Does the new regime give Professional Tax deduction?", a: "No. Professional tax is only deductible in the old tax regime." },
          { q: "What is Employer NPS (80CCD(2))?", a: "If your employer deposits money into your NPS tier-1 account, that amount is deductible from your taxable income. This deduction is available in BOTH the old and the new tax regime, making it a highly effective tax-saving tool. It is capped at 14% of your Basic Salary." },
          { q: "Is Employer NPS different from my own NPS contribution?", a: "Yes. Employer NPS falls under 80CCD(2). Your own personal contribution falls under 80CCD(1B) (extra ₹50,000 benefit). We will ask about your personal NPS contribution in a later step." }
        ]}
      />
    </StepWrapper>
  );
}
