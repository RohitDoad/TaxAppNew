import React from 'react';
import SliderInput from './SliderInput';
import { formatCurrency, parseNumber } from '../../utils';

function NumberInput({ label, value, onChange, info }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0 hover:bg-gray-50/30 transition-colors px-1 rounded">
      <div className="flex items-center gap-1.5">
        <label className="text-sm text-gray-600">{label}</label>
        {info && (
          <svg className="w-3.5 h-3.5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
      </div>
      <div className="relative w-32">
        <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">₹</span>
        <input 
          type="text" 
          value={formatCurrency(value)}
          onChange={(e) => onChange(parseNumber(e.target.value))}
          className="w-full pl-6 pr-3 py-1.5 text-right rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm font-semibold text-gray-800 bg-white transition-all"
        />
      </div>
    </div>
  );
}

export default function TaxInputCard({ data, setData, onCalculate }) {
  const update = (key, val) => setData(prev => ({ ...prev, [key]: val }));

  return (
    <div className="bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-6 xl:p-8 sticky top-6">
      <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
        </div>
        <div>
          <h2 className="text-lg font-bold text-gray-900">Your Tax Information</h2>
          <p className="text-xs text-gray-500">Enter your details below to calculate tax</p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-900 mb-4">Annual Income</h3>
        <SliderInput 
          label="Gross Annual Income" 
          value={data.grossIncome} 
          onChange={(v) => update('grossIncome', v)} 
        />
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-900 mb-3">Deductions under Old Regime</h3>
        <div className="space-y-1">
          <NumberInput label="80C Deductions" value={data.d80c} onChange={(v) => update('d80c', v)} info />
          <NumberInput label="80D Deductions" value={data.d80d} onChange={(v) => update('d80d', v)} info />
          <NumberInput label="HRA Exemption" value={data.hra} onChange={(v) => update('hra', v)} info />
          <NumberInput label="Other Deductions" value={data.other} onChange={(v) => update('other', v)} info />
        </div>
        <button className="text-xs font-semibold text-indigo-600 mt-3 hover:text-indigo-700 flex items-center gap-1 px-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Add more deductions
        </button>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-900 mb-3">Other Information</h3>
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <label className="text-sm text-gray-600">Age</label>
          <select 
            value={data.age} 
            onChange={(e) => update('age', e.target.value)}
            className="text-sm font-semibold text-gray-800 bg-transparent border-none focus:ring-0 cursor-pointer pr-8 py-1"
          >
            <option value="below60">Below 60 years</option>
            <option value="senior">60 to 80 years</option>
            <option value="superSenior">Above 80 years</option>
          </select>
        </div>
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <label className="text-sm text-gray-600">Residence Status</label>
          <select className="text-sm font-semibold text-gray-800 bg-transparent border-none focus:ring-0 cursor-pointer pr-8 py-1">
            <option>Resident</option>
            <option>Non-Resident</option>
          </select>
        </div>
      </div>

      <button 
        onClick={onCalculate}
        className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold text-sm shadow-[0_4px_14px_0_rgb(79,70,229,0.39)] transition-all flex items-center justify-center gap-2"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
        Calculate Tax
      </button>
      <div className="text-center mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-400 font-medium">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
        Your data is secure and private
      </div>
    </div>
  );
}
