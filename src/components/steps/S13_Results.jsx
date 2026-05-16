import SectionA_Verdict from '../results/SectionA_Verdict';
import SectionB_TaxSummary from '../results/SectionB_TaxSummary';
import SectionC_DetailedBreakdown from '../results/SectionC_DetailedBreakdown';
import SectionD_Education from '../results/SectionD_Education';
import SectionE_NextSteps from '../results/SectionE_NextSteps';

export default function S13_Results({ results, data, reset, skipTo }) {
  if (!results) return null;

  return (
    <div className="min-h-screen bg-[#FAFAFA] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <SectionA_Verdict results={results} data={data} />
            <SectionE_NextSteps results={results} data={data} />
            <SectionD_Education results={results} data={data} />
            
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 space-y-1.5">
              <p className="text-sm font-semibold text-amber-900">Important disclaimer: This is an estimate based on the information you provided — not exact tax advice.</p>
              <p className="text-xs text-amber-800">It does not cover capital gains, rental income, other income sources, or surcharge (for income above ₹50 lakh). Please verify with a CA or the Income Tax portal before filing.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <button onClick={() => skipTo(4)} className="flex-1 py-3 rounded-xl border-2 border-indigo-200 text-indigo-700 font-bold hover:bg-indigo-50 transition-colors">
                Go back and edit my inputs
              </button>
              <button onClick={reset} className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-700 font-bold hover:bg-gray-50 transition-colors">
                Start Over
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <SectionB_TaxSummary results={results} data={data} />
            <SectionC_DetailedBreakdown results={results} data={data} />

            <div className="flex items-center justify-center gap-6 pt-4 px-4 text-[10px] font-medium text-gray-400 uppercase tracking-wide">
              <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>FY 2025-26 Rules</div>
              <div className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>Data is private</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
