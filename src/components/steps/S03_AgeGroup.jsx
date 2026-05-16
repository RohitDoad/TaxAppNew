import { useRef } from 'react';
import StepWrapper from '../StepWrapper';
import CommonQuestions from '../CommonQuestions';

const AGE_OPTIONS = [
  { value: 'below60', label: 'Below 60 years', desc: 'Basic exemption: ₹2,50,000 under old regime' },
  { value: 'senior', label: '60 to 79 years', tag: 'Senior Citizen', desc: 'Basic exemption: ₹3,00,000 under old regime' },
  { value: 'superSenior', label: '80 years or above', tag: 'Super Senior Citizen', desc: 'Basic exemption: ₹5,00,000 under old regime' },
];

export default function S03_AgeGroup(props) {
  const { data, update, goNext } = props;
  const faqRef = useRef(null);

  const isValid = data.ageGroup !== null;

  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">🎂</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">About You</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-6">
        Which age group do you fall in?
      </h1>
      
      <div className="space-y-3 mb-8">
        {AGE_OPTIONS.map((opt) => {
          const isSelected = data.ageGroup === opt.value;
          return (
            <label 
              key={opt.value}
              className={`block p-4 rounded-xl border-2 cursor-pointer transition-all ${
                isSelected ? 'border-indigo-600 bg-indigo-50' : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`font-semibold ${isSelected ? 'text-indigo-900' : 'text-gray-900'}`}>{opt.label}</span>
                    {opt.tag && (
                      <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100 px-2 py-0.5 rounded-md">{opt.tag}</span>
                    )}
                  </div>
                  <p className={`text-xs mt-1 ${isSelected ? 'text-indigo-700' : 'text-gray-500'}`}>{opt.desc}</p>
                </div>
                <input 
                  type="radio" 
                  name="ageGroup" 
                  value={opt.value}
                  checked={isSelected}
                  onChange={(e) => update({ ageGroup: e.target.value })}
                  className="sr-only"
                />
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  isSelected ? 'border-indigo-600 bg-indigo-600' : 'border-gray-300 bg-white'
                }`}>
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                </div>
              </div>
            </label>
          );
        })}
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
          { q: "Why does age matter?", a: "Tax laws provide higher basic exemption limits and tax benefits (like 80TTB for interest income) to senior citizens under the old tax regime." },
          { q: "What if I turn 60 this year?", a: "If you turn 60 at any time during the financial year (April 1, 2025 to March 31, 2026), you are considered a Senior Citizen for the entire year." },
          { q: "Does the new regime have age benefits?", a: "No, the new tax regime has the same slab rates for everyone regardless of age." }
        ]}
      />
    </StepWrapper>
  );
}
