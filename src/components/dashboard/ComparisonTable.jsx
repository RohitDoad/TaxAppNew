import React from 'react';
import { fmt } from '../../utils';

export default function ComparisonTable({ results }) {
  if (!results) return null;
  const { newRegime, oldRegime, grossIncome } = results;

  const diffStr = (n, o, inverse=false) => {
    const diff = n - o;
    if (diff === 0) return '—';
    const isPositive = diff > 0;
    const isGood = inverse ? !isPositive : isPositive;
    
    return (
      <span className={isGood ? 'text-green-600' : 'text-red-500'}>
        {isPositive ? '+' : '-'}{fmt(Math.abs(diff))}
      </span>
    );
  };
  
  const diffTax = (n, o) => diffStr(n, o, true); // lower tax is better

  const rows = [
    { label: "Gross Total Income", n: grossIncome, o: grossIncome, d: diffStr(grossIncome, grossIncome) },
    { label: "Total Deductions", n: newRegime.totalDeductions, o: oldRegime.totalDeductions, d: diffStr(newRegime.totalDeductions, oldRegime.totalDeductions) },
    { label: "Taxable Income", n: newRegime.taxableIncome, o: oldRegime.taxableIncome, d: diffTax(newRegime.taxableIncome, oldRegime.taxableIncome) },
    { label: "Income Tax", n: newRegime.incomeTax, o: oldRegime.incomeTax, d: diffTax(newRegime.incomeTax, oldRegime.incomeTax) },
    { label: "Health & Education Cess", n: newRegime.cess, o: oldRegime.cess, d: diffTax(newRegime.cess, oldRegime.cess) },
    { label: "Total Tax Payable (TDS)", n: newRegime.totalTax, o: oldRegime.totalTax, d: diffTax(newRegime.totalTax, oldRegime.totalTax), isBold: true },
  ];

  return (
    <div className="bg-white border border-gray-100 rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] overflow-hidden mt-8">
      <div className="px-6 py-5 border-b border-gray-100">
        <h3 className="text-base font-bold text-gray-900">Detailed Comparison</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50/50 text-xs text-gray-500 font-semibold border-b border-gray-100">
            <tr>
              <th className="px-6 py-4">Particulars</th>
              <th className="px-6 py-4 text-indigo-600">New Regime</th>
              <th className="px-6 py-4 text-orange-500">Old Regime</th>
              <th className="px-6 py-4">Difference</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {rows.map((r, i) => (
              <tr key={i} className={`hover:bg-gray-50/30 transition-colors ${r.isBold ? 'bg-indigo-50/30' : ''}`}>
                <td className={`px-6 py-4 text-gray-700 ${r.isBold ? 'font-bold text-indigo-900' : 'font-medium'}`}>{r.label}</td>
                <td className={`px-6 py-4 ${r.isBold ? 'font-bold text-indigo-700' : 'font-semibold text-gray-800'}`}>{fmt(r.n)}</td>
                <td className={`px-6 py-4 ${r.isBold ? 'font-bold text-orange-600' : 'font-semibold text-gray-800'}`}>{fmt(r.o)}</td>
                <td className={`px-6 py-4 font-bold`}>{r.d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
