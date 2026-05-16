import React, { useState, useEffect } from 'react';
import TaxInputCard from './components/dashboard/TaxInputCard';
import ComparisonCard from './components/dashboard/ComparisonCard';
import ComparisonTable from './components/dashboard/ComparisonTable';
import RecommendationPanel from './components/dashboard/RecommendationPanel';
import TaxSummaryHeader from './components/dashboard/TaxSummaryHeader';
import { computeSimpleTax } from './simpleTaxEngine';

const INITIAL_DATA = {
  grossIncome: 1200000,
  d80c: 150000,
  d80d: 25000,
  hra: 100000,
  other: 25000,
  age: 'below60'
};

export default function Dashboard() {
  const [data, setData] = useState(INITIAL_DATA);
  const [results, setResults] = useState(null);

  const calculate = () => {
    const res = computeSimpleTax(data);
    setResults(res);
  };

  useEffect(() => {
    calculate();
  }, []); // Run once on mount to show initial calculation

  return (
    <div className="min-h-screen bg-[#FDFDFE] text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-20">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <TaxSummaryHeader results={results} />
        
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Panel */}
          <div className="w-full lg:w-[35%] xl:w-[32%] shrink-0">
            <TaxInputCard data={data} setData={setData} onCalculate={calculate} />
          </div>

          {/* Right Panel */}
          <div className="w-full lg:w-[65%] xl:w-[68%]">
            <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6 xl:p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" /></svg>
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Tax Regime Comparison</h2>
                  <p className="text-xs text-gray-500">Choose the regime that saves you the most</p>
                </div>
              </div>

              {results && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ComparisonCard 
                      title="New Regime"
                      totalTax={results.newRegime.totalTax}
                      isRecommended={results.recommended === 'new'}
                      savings={results.savings}
                      payExtra={results.savings}
                      isNew={true}
                    />
                    <ComparisonCard 
                      title="Old Regime"
                      totalTax={results.oldRegime.totalTax}
                      isRecommended={results.recommended === 'old'}
                      savings={results.savings}
                      payExtra={results.savings}
                      isNew={false}
                    />
                  </div>

                  <ComparisonTable results={results} />
                  <RecommendationPanel results={results} />
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
