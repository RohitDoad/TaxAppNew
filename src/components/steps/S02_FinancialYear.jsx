import StepWrapper from '../StepWrapper';

export default function S02_FinancialYear(props) {
  return (
    <StepWrapper {...props}>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-6 h-6 rounded-lg bg-indigo-100 flex items-center justify-center">
          <span className="text-xs">📅</span>
        </div>
        <h2 className="text-xs font-medium text-indigo-600 uppercase tracking-wide">Financial Year</h2>
      </div>
      
      <h1 className="text-xl font-bold text-gray-900 leading-tight mb-6">
        Which financial year are you calculating tax for?
      </h1>
      
      <div className="space-y-4 mb-8">
        <div className="p-4 bg-indigo-50 border-2 border-indigo-600 rounded-xl flex items-center justify-between">
          <div>
            <p className="font-bold text-indigo-900">FY 2025-26</p>
            <p className="text-xs text-indigo-700 mt-0.5">April 2025 to March 2026</p>
          </div>
          <div className="w-5 h-5 rounded-full border-2 border-indigo-600 bg-indigo-600 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-white"></div>
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Note: This calculator uses the latest rules announced in Budget 2024, applicable for income earned between Apr 1, 2025 and Mar 31, 2026.
        </p>
      </div>

      <button 
        onClick={props.goNext}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 active:from-indigo-800 active:to-purple-800 text-white font-bold py-3 px-6 rounded-xl text-sm transition-all shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
      >
        Continue →
      </button>
    </StepWrapper>
  );
}
