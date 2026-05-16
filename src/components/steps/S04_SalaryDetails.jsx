import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import NumberInput from '../NumberInput';
import FrequencyInput from '../FrequencyInput';
import ConfusedLink from '../ConfusedLink';
import CommonQuestions from '../CommonQuestions';

export default function S04_SalaryDetails(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const tk = Number(data.takeHomeSalaryMonthly) || 0;
  const basic = Number(data.basicSalaryMonthly) || 0;
  const bonus = (data.hasBonus && Number(data.bonus) > 0) ? Number(data.bonus) : 0;
  
  const annualTakeHome = tk * 12;
  const totalIncome = annualTakeHome + bonus;

  const showBasicWarning = basic > tk && tk > 0;
  const showSurchargeWarning = totalIncome > 5000000;

  const isValid = tk > 0 && basic > 0 && data.hasBonus !== null && (!data.hasBonus || bonus > 0);

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">💰</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Your Salary</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-6">
        What does your salary look like?
      </h1>

      <div className="space-y-6 mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <NumberInput
            id="takeHome"
            label="Take-home salary (Monthly)"
            value={data.takeHomeSalaryMonthly}
            onChange={(val) => update({ takeHomeSalaryMonthly: val })}
            hint="The amount credited to your bank account each month — not your CTC or gross salary."
            required
          />
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label htmlFor="basicPay" className="block text-sm font-medium text-gray-700">
                Basic Pay (Monthly) <span className="text-red-600">*</span>
              </label>
              <ConfusedLink faqRef={faqRef} label="Where is this?" />
            </div>
            <NumberInput
              id="basicPay"
              value={data.basicSalaryMonthly}
              onChange={(val) => update({ basicSalaryMonthly: val })}
              hint="Check your salary slip. It's usually 40-50% of your CTC."
            />
          </div>
        </div>

        {annualTakeHome > 0 && (
          <div className="reveal px-4 py-2.5 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between">
            <span className="text-sm font-semibold text-indigo-800">Annual Fixed Salary:</span>
            <span className="text-lg font-bold text-indigo-700">₹{(annualTakeHome).toLocaleString('en-IN')}</span>
          </div>
        )}

        {showBasicWarning && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-sm reveal">
            <strong>Check your numbers:</strong> Your basic pay is higher than your take-home salary. Basic pay is only one component of your salary and should be lower than what you receive in your bank account.
          </div>
        )}

        {showSurchargeWarning && (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 p-3 rounded-xl text-sm reveal">
            <strong>Note on high income:</strong> Incomes above ₹50,00,000 attract a surcharge (10% to 37% additional tax). This calculator does not handle surcharge calculations. Please consult a CA.
          </div>
        )}

        <div className="pt-4 border-t border-gray-100">
          <p className="text-sm font-semibold text-gray-800 mb-3">Do you get any extra money apart from your fixed monthly salary?</p>
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => update({ hasBonus: true })}
              className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasBonus === true ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
            >
              Yes, I get bonus/LTA
            </button>
            <button
              onClick={() => update({ hasBonus: false, bonus: '' })}
              className={`flex-1 py-2.5 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${data.hasBonus === false ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'}`}
            >
              No
            </button>
          </div>

          {data.hasBonus === true && (
            <div className="reveal p-4 bg-blue-50 border border-blue-100 rounded-xl space-y-4">
              <FrequencyInput
                id="bonusAmount"
                label="How much extra do you expect this year?"
                value={data.bonus}
                onChange={(val) => update({ bonus: val })}
                required
              />
              <div className="bg-white p-3 rounded-lg border border-blue-100">
                <p className="text-xs text-blue-800 font-medium mb-1">Not sure of the exact amount?</p>
                <p className="text-xs text-blue-600">Enter a realistic guess. You can always come back and change it later.</p>
                <p className="text-[11px] text-gray-500 mt-2 pt-2 border-t border-gray-100">
                  Don't include: your fixed monthly salary, or reimbursements (like phone bill) which aren't taxed.
                </p>
              </div>
            </div>
          )}

          {data.hasBonus === false && (
            <div className="reveal text-sm text-gray-500 bg-gray-50 p-3 rounded-lg border border-gray-200">
              Got it — we'll use only your fixed monthly salary.
            </div>
          )}
        </div>
        
        {totalIncome > 0 && tk > 0 && data.hasBonus && bonus > 0 && (
          <div className="reveal px-4 py-3 bg-green-50 border border-green-200 rounded-xl flex items-center justify-between">
            <span className="text-sm font-semibold text-green-800">Total Salary (Fixed + Bonus):</span>
            <span className="text-lg font-black text-green-700">₹{(totalIncome).toLocaleString('en-IN')}</span>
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
          { q: "Why take-home and not CTC?", a: "CTC includes company contributions (like employer PF) that don't reach your bank account. Take-home salary gives us a more accurate picture of your actual taxable cash income." },
          { q: "Where do I find my Basic Pay?", a: "Look at any recent salary slip. It's usually the very first item under 'Earnings'. It's typically 40% to 50% of your gross pay." },
          { q: "Do I include PF deductions in take-home?", a: "No. Enter the exact amount that hits your bank account. We will ask about your PF and other deductions in the next steps." },
          { q: "What if my salary changes mid-year?", a: "Calculate the average monthly salary for the year, or enter your latest salary. This is an estimate to help you choose the right tax regime." },
          { q: "Should I include reimbursements?", a: "No. Things like internet or phone reimbursements that your company pays you back for are generally tax-free." }
        ]}
      />
    </StepWrapper>
  );
}
