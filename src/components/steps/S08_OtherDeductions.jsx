import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import FrequencyInput from '../FrequencyInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S08_OtherDeductions(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);
  
  const isValid = true; 

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">🛡️</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Health & NPS</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-2">
        Do you pay for Health Insurance or NPS?
      </h1>
      <p className="text-sm text-gray-500 mb-6">
        These provide additional tax benefits over and above the ₹1.5L limit of 80C.
      </p>

      <div className="space-y-4 mb-8">
        
        {/* Personal NPS */}
        <div className={`p-4 rounded-xl border-2 transition-all ${data.hasPersonalNPS ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
          <div className="flex items-start justify-between">
            <div className="pr-4">
              <h3 className="font-semibold text-gray-900 text-sm">Personal NPS Contribution</h3>
              <p className="text-xs text-gray-500 mt-1">Under Section 80CCD(1B). <ConfusedLink faqRef={faqRef} label="What is this?" /></p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={data.hasPersonalNPS}
                onChange={(e) => update({ hasPersonalNPS: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          
          {data.hasPersonalNPS && (
            <div className="mt-4 pt-4 border-t border-indigo-100 reveal">
              <FrequencyInput
                id="npsAmount"
                label="Amount invested this year"
                value={data.personalNPS}
                onChange={(val) => update({ personalNPS: val })}
                hint="You get an extra tax deduction of up to ₹50,000 for this."
              />
            </div>
          )}
        </div>

        {/* Self Health Insurance */}
        <div className={`p-4 rounded-xl border-2 transition-all ${data.hasSelfInsurance ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
          <div className="flex items-start justify-between">
            <div className="pr-4">
              <h3 className="font-semibold text-gray-900 text-sm">Health Insurance (Self/Family)</h3>
              <p className="text-xs text-gray-500 mt-1">Premiums paid for yourself, spouse, or dependent children (Section 80D).</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={data.hasSelfInsurance}
                onChange={(e) => update({ hasSelfInsurance: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          
          {data.hasSelfInsurance && (
            <div className="mt-4 pt-4 border-t border-indigo-100 reveal">
              <FrequencyInput
                id="selfHealthAmount"
                label="Premium paid this year"
                value={data.selfInsurancePremium}
                onChange={(val) => update({ selfInsurancePremium: val })}
                hint="Max deduction is ₹25,000 (or ₹50,000 if you are a senior citizen)."
              />
            </div>
          )}
        </div>

        {/* Parents Health Insurance */}
        <div className={`p-4 rounded-xl border-2 transition-all ${data.hasParentInsurance ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300'}`}>
          <div className="flex items-start justify-between">
            <div className="pr-4">
              <h3 className="font-semibold text-gray-900 text-sm">Health Insurance for Parents</h3>
              <p className="text-xs text-gray-500 mt-1">Premiums paid for your parents' medical insurance.</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer shrink-0 mt-1">
              <input 
                type="checkbox" 
                className="sr-only peer"
                checked={data.hasParentInsurance}
                onChange={(e) => update({ hasParentInsurance: e.target.checked })}
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
          
          {data.hasParentInsurance && (
            <div className="mt-4 pt-4 border-t border-indigo-100 reveal space-y-4">
              <div className="flex items-center gap-3">
                <label className="text-sm font-medium text-gray-700">Are any of your parents 60 years or older?</label>
                <div className="flex items-center gap-2">
                  <button onClick={() => update({ parentsAbove60: true })} className={`px-3 py-1 text-xs font-semibold rounded-md border ${data.parentsAbove60 === true ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}>Yes</button>
                  <button onClick={() => update({ parentsAbove60: false })} className={`px-3 py-1 text-xs font-semibold rounded-md border ${data.parentsAbove60 === false ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'}`}>No</button>
                </div>
              </div>

              {data.parentsAbove60 !== null && (
                <div className="reveal">
                  <FrequencyInput
                    id="parentHealthAmount"
                    label="Premium paid this year"
                    value={data.parentInsurancePremium}
                    onChange={(val) => update({ parentInsurancePremium: val })}
                    hint={`Max deduction is ${data.parentsAbove60 ? '₹50,000 (Senior Citizen parents)' : '₹25,000'}.`}
                  />
                </div>
              )}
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
          { q: "What is Section 80CCD(1B)?", a: "The government encourages retirement savings through the National Pension System (NPS). If you voluntarily invest in an NPS Tier-1 account, you get an extra tax deduction of up to ₹50,000. This is ON TOP of the ₹1.5L limit of 80C." },
          { q: "Is this NPS different from Employer NPS?", a: "Yes. Employer NPS is handled by your company (80CCD(2)). This section is for money YOU deposit yourself directly into your NPS account." },
          { q: "Can I claim preventive health checkups?", a: "Yes, under 80D you can claim up to ₹5,000 for preventive health checkups for your family. Note that this ₹5,000 is included WITHIN your overall ₹25k/₹50k 80D limit, not extra." }
        ]}
      />
    </StepWrapper>
  );
}
