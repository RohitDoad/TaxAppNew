import React from 'react';
import { fmt } from '../../utils';

export default function ComparisonCard({ title, totalTax, isRecommended, savings, payExtra, isNew }) {
  return (
    <div className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${isRecommended ? 'border-indigo-500 bg-indigo-50/30 shadow-[0_8px_30px_rgb(79,70,229,0.12)]' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
      
      {isRecommended && (
        <div className="absolute -top-3 left-6 bg-green-100 text-green-700 text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1 border border-green-200 shadow-sm">
          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
          Recommended
        </div>
      )}

      <div className="flex justify-between items-start mb-6">
        <h3 className={`text-xl font-bold ${isNew ? 'text-indigo-600' : 'text-orange-500'}`}>{title}</h3>
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isNew ? 'bg-indigo-100 text-indigo-600' : 'bg-orange-50 text-orange-500'}`}>
          {isNew ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          )}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Tax Payable</p>
        <p className={`text-4xl font-black tracking-tight ${isRecommended ? 'text-indigo-900' : 'text-gray-900'}`}>{fmt(totalTax)}</p>
      </div>

      {isRecommended ? (
        <div className="bg-green-100/50 rounded-xl p-3 flex justify-between items-center">
          <span className="text-sm font-semibold text-green-700">You Save</span>
          <span className="text-sm font-bold text-green-700">{fmt(savings)}</span>
        </div>
      ) : (
        <div className="bg-orange-50 rounded-xl p-3 flex justify-between items-center">
          <span className="text-sm font-semibold text-orange-700">You Pay Extra</span>
          <span className="text-sm font-bold text-orange-700">{fmt(payExtra)}</span>
        </div>
      )}
    </div>
  );
}
