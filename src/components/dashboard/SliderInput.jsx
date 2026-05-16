import React from 'react';
import { formatCurrency, parseNumber } from '../../utils';

export default function SliderInput({ label, value, onChange, min=0, max=5000000, prefix="₹" }) {
  const displayValue = formatCurrency(value);
  
  const handleInputChange = (e) => {
    onChange(parseNumber(e.target.value));
  };
  
  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <label className="text-sm font-semibold text-gray-700">{label}</label>
      </div>
      <div className="relative mb-4">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 font-medium">{prefix}</span>
        <input 
          type="text" 
          value={displayValue}
          onChange={handleInputChange}
          className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all font-medium text-gray-900 bg-gray-50/50"
        />
      </div>
      <div className="px-1">
        <input 
          type="range" 
          min={min} 
          max={max} 
          step="50000"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-2 font-medium">
          <span>₹0</span>
          <span>₹50L+</span>
        </div>
      </div>
    </div>
  );
}
