import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S05_HRA(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  // Validation logic
  let isValid = false;
  if (data.paysRent === false) {
    isValid = true;
  } else if (data.paysRent === true) {
    if (Number(data.monthlyRent) > 0) {
      if (data.hasHRAInSalary === false) {
        isValid = true;
      } else if (data.hasHRAInSalary === true) {
        if (Number(data.hraMonthly) > 0 && data.cityType !== null) {
          isValid = true;
        }
      }
    }
  }

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">🏠</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Rent & HRA</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-6">
        Do you pay rent for your accommodation?
      </h1>

      <div className="space-y-6 mb-8">
        <div className="flex gap-3">
          <button
            onClick={() => update({ paysRent: true })}
            className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.paysRent === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
          >
            Yes, I pay rent
          </button>
          <button
            onClick={() => update({ paysRent: false, monthlyRent: '', hasHRAInSalary: null, hraMonthly: '', cityType: null, hasHRA: false })}
            className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.paysRent === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
          >
            No, I don't
          </button>
        </div>

        {data.paysRent === false && (
          <div className="reveal text-sm text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-200">
            Got it. You cannot claim HRA tax exemption. We'll skip this part.
          </div>
        )}

        {data.paysRent === true && (
          <div className="reveal space-y-6 pt-2 border-t border-gray-100">
            <NumberInput
              id="rentAmount"
              label="How much rent do you pay per month?"
              value={data.monthlyRent}
              onChange={(val) => update({ monthlyRent: val })}
              required
            />

            {Number(data.monthlyRent) > 0 && (
              <div className="reveal space-y-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-700">Does your salary slip have an HRA component?</p>
                  <ConfusedLink faqRef={faqRef} label="What is HRA?" />
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => update({ hasHRAInSalary: true, hasHRA: true })}
                    className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasHRAInSalary === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => update({ hasHRAInSalary: false, hasHRA: false, hraMonthly: '', cityType: null })}
                    className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasHRAInSalary === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                  >
                    No
                  </button>
                </div>

                {data.hasHRAInSalary === false && (
                  <div className="reveal text-sm text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-200">
                    If you pay rent but don't receive HRA, you might be eligible for Section 80GG deduction (up to ₹60,000/year). We don't calculate 80GG in this tool yet, but keep it in mind!
                  </div>
                )}

                {data.hasHRAInSalary === true && (
                  <div className="reveal p-4 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-5">
                    <NumberInput
                      id="hraAmount"
                      label="Monthly HRA received"
                      value={data.hraMonthly}
                      onChange={(val) => update({ hraMonthly: val })}
                      hint="Check your salary slip for this exact amount."
                      required
                    />

                    <div className="space-y-2 pt-2">
                      <label className="block text-sm font-medium text-gray-700">
                        Where do you live? <span className="text-red-600">*</span>
                      </label>
                      <div className="flex gap-3">
                        <button
                          onClick={() => update({ cityType: 'metro' })}
                          className={`flex-1 py-2 px-3 rounded-xl border-2 font-semibold text-sm transition-all ${data.cityType === 'metro' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                        >
                          Metro City
                          <span className="block text-[10px] font-normal mt-0.5 text-gray-500">Delhi, Mumbai, Chennai, Kolkata</span>
                        </button>
                        <button
                          onClick={() => update({ cityType: 'nonMetro' })}
                          className={`flex-1 py-2 px-3 rounded-xl border-2 font-semibold text-sm transition-all ${data.cityType === 'nonMetro' ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
                        >
                          Non-Metro City
                          <span className="block text-[10px] font-normal mt-0.5 text-gray-500">Bengaluru, Pune, Hyderabad, etc.</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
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
          { q: "What is HRA?", a: "HRA stands for House Rent Allowance. It is a part of your salary provided by your employer to cover accommodation expenses. If you pay rent, a portion of this HRA is exempt from tax under the old tax regime." },
          { q: "Does the new regime give HRA exemption?", a: "No. The new tax regime does not allow you to claim HRA exemption, regardless of whether you pay rent or receive HRA." },
          { q: "Why do you need my basic pay and city?", a: "The government uses a specific formula to calculate your HRA exemption. It is the lowest of: \n1. Actual HRA received\n2. Rent paid minus 10% of Basic Salary\n3. 50% of Basic Salary (if living in a Metro) or 40% (if in a Non-Metro)." },
          { q: "Is Bengaluru a metro city for HRA?", a: "No, according to Income Tax rules, only Delhi, Mumbai, Chennai, and Kolkata are considered Metro cities for the 50% HRA calculation. Bengaluru, Hyderabad, Pune etc. fall under the 40% non-metro category." }
        ]}
      />
    </StepWrapper>
  );
}
