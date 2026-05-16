import React from 'react';
import { fmt } from '../../utils';

export default function TaxSummaryHeader({ results }) {
  if (!results) return null;
  const isNew = results.recommended === 'new';
  
  return (
    <div className="flex items-center justify-between mb-8">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 border border-indigo-100 shadow-sm">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Your Income Tax Calculator</h1>
          <p className="text-sm text-gray-500 mt-0.5">Compare and choose the best tax regime for maximum savings</p>
        </div>
      </div>
      
      <div className="hidden md:flex bg-indigo-50 border border-indigo-100 rounded-xl py-2.5 px-4 items-center gap-4 shadow-sm">
        <div className="flex items-center gap-1.5 text-indigo-600 text-xs font-bold uppercase tracking-wide">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
          Recommendation
        </div>
        <div className="w-px h-8 bg-indigo-200"></div>
        <div className="text-xs">
          <div className="text-indigo-900 font-medium">{isNew ? 'New' : 'Old'} Regime saves you more</div>
          <div className="text-indigo-600 font-bold">You save {fmt(results.savings)}</div>
        </div>
      </div>
    </div>
  );
}
