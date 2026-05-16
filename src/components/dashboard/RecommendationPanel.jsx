import React from 'react';
import { fmt } from '../../utils';

export default function RecommendationPanel({ results }) {
  if (!results) return null;
  const isNew = results.recommended === 'new';
  const regimeName = isNew ? 'New Regime' : 'Old Regime';
  
  return (
    <div className={`mt-6 p-5 rounded-xl border flex items-start gap-4 ${isNew ? 'bg-indigo-50 border-indigo-100' : 'bg-orange-50 border-orange-100'}`}>
      <div className={`mt-1 p-2 rounded-lg ${isNew ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-100 text-orange-600'}`}>
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
      </div>
      <div>
        <h4 className={`text-sm font-bold mb-1 ${isNew ? 'text-indigo-900' : 'text-orange-900'}`}>Why {regimeName} is Better?</h4>
        <p className={`text-xs leading-relaxed ${isNew ? 'text-indigo-800' : 'text-orange-800'}`}>
          Even with {fmt(results.oldRegime.totalDeductions)} in deductions under the old regime, the {isNew ? "new regime's lower tax rates still save you more money this year." : "old regime provides significantly more tax relief, offsetting the higher slab rates."}
        </p>
      </div>
    </div>
  );
}
