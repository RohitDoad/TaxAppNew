import { useState } from 'react';
import { fmt, fmtNum } from '../../utils';
import { NEW_REGIME_SLABS, OLD_REGIME_SLABS_BELOW60, OLD_REGIME_SLABS_SENIOR, OLD_REGIME_SLABS_SUPER_SENIOR } from '../../constants';

function fmtL(n) {
  if (n >= 100000) return `${(n / 100000).toFixed(n % 100000 === 0 ? 0 : 1)}L`;
  return fmtNum(n);
}

function getOldSlabs(ageGroup) {
  if (ageGroup === 'superSenior') return OLD_REGIME_SLABS_SUPER_SENIOR;
  if (ageGroup === 'senior') return OLD_REGIME_SLABS_SENIOR;
  return OLD_REGIME_SLABS_BELOW60;
}

function slabLabel(prev, upTo) {
  if (prev === 0) return upTo === null ? 'All' : `0 – ${fmtL(upTo)}`;
  return upTo === null ? `${fmtL(prev)}+` : `${fmtL(prev)} – ${fmtL(upTo)}`;
}

function computeSlabRows(taxableIncome, slabs) {
  if (taxableIncome <= 0) return [];
  const rows = [];
  let prev = 0;
  for (const slab of slabs) {
    const { upTo, rate } = slab;
    const bandLimit = upTo === null ? Infinity : upTo;
    const inBand = Math.max(0, Math.min(taxableIncome - prev, bandLimit - prev));
    
    if (rate > 0 && inBand > 0) {
      rows.push({
        label: slabLabel(prev, upTo),
        rate: `${Math.round(rate * 100)}%`,
        tax: Math.round(inBand * rate),
        active: true
      });
    } else if (inBand > 0) {
      rows.push({
        label: slabLabel(prev, upTo),
        rate: '0%',
        tax: 0,
        active: true
      });
    } else {
      rows.push({
        label: slabLabel(prev, upTo),
        rate: `${Math.round(rate * 100)}%`,
        tax: 0,
        active: false
      });
    }
    prev = bandLimit;
    if (taxableIncome <= prev) break;
  }
  return rows;
}

function SectionHeader({ step, label }) {
  return (
    <div className="pt-4 pb-1 flex items-center gap-2">
      <div className="w-5 h-5 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 text-[10px] font-bold">{step}</div>
      <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{label}</div>
    </div>
  );
}

function Row({ label, newVal, oldVal, deduction, dimNew }) {
  return (
    <div className="flex border-b border-gray-50/50 last:border-0">
      <div className="flex-1 py-1.5 pr-3 text-xs text-gray-600 pl-7">{label}</div>
      <div className={`w-[27%] shrink-0 py-1.5 px-2 text-xs text-right ${dimNew ? 'text-gray-300' : deduction ? 'text-green-700' : 'text-gray-700'}`}>{newVal}</div>
      <div className={`w-[27%] shrink-0 py-1.5 pl-2 text-xs text-right ${deduction ? 'text-green-700' : 'text-gray-700'}`}>{oldVal}</div>
    </div>
  );
}

function ResultRow({ label, newVal, oldVal, isWinner, final }) {
  return (
    <div className={`pt-2 pb-1 rounded-lg py-2.5 flex items-center ${final ? 'bg-gray-100' : 'bg-indigo-50'} mt-1`}>
      <div className="flex-1 pl-7 pr-3 text-xs font-semibold text-gray-800">= {label}</div>
      <div className={`w-[27%] shrink-0 text-right pr-2 ${final && isWinner === 'new' ? 'text-green-700 text-sm font-bold' : 'text-gray-700 text-xs font-semibold'}`}>{newVal}</div>
      <div className={`w-[27%] shrink-0 text-right pr-2 ${final && isWinner === 'old' ? 'text-green-700 text-sm font-bold' : 'text-gray-700 text-xs font-semibold'}`}>{oldVal}</div>
    </div>
  );
}

function SlabTable({ label, slabRows, totalTax, isWinner }) {
  return (
    <div className={`rounded-lg border overflow-hidden flex flex-col ${isWinner ? 'border-indigo-200 bg-indigo-50/30' : 'border-gray-200 bg-gray-50/50'}`}>
      <div className="px-2 py-1.5 text-xs font-semibold flex justify-between items-center bg-white/50 border-b border-gray-100">
        <span>{label}</span>
        {isWinner && <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>}
      </div>
      <div className="divide-y divide-gray-100">
        {slabRows.map((row, i) => (
          <div key={i} className={`flex items-center px-2 py-1 text-[11px] gap-1 ${row.active ? 'bg-indigo-50/60 text-indigo-700 font-medium' : 'text-gray-400'}`}>
            <div className="flex-1 whitespace-nowrap">{row.label}</div>
            <div className="w-8 text-center">{row.rate}</div>
            <div className="w-14 text-right">₹{fmtNum(row.tax)}</div>
          </div>
        ))}
      </div>
      <div className="border-t-2 border-gray-200 px-2 py-1 flex justify-between items-center font-semibold text-xs">
        <span>Slab Tax</span>
        <span>{fmt(totalTax)}</span>
      </div>
    </div>
  );
}

export default function SectionC_DetailedBreakdown({ results, data }) {
  if (!results) return null;

  const { newRegime: n, oldRegime: o, recommended } = results;

  const newTaxAfterRebate = Math.max(0, n.slabTax - n.rebate - (n.marginalRelief || 0));
  const oldTaxAfterRebate = Math.max(0, o.slabTax - o.rebate);

  const newSlabRows = computeSlabRows(n.taxableIncome, NEW_REGIME_SLABS);
  const oldSlabRows = computeSlabRows(o.taxableIncome, getOldSlabs(data?.ageGroup));

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white mb-6 shadow-sm">
      <div className="w-full px-4 py-3 bg-gray-50 flex items-center justify-between text-sm font-bold text-gray-800 border-b border-gray-200">
        <span>Detailed Tax Breakdown</span>
      </div>

      <div className="px-4 pb-4">
        <div className="flex mt-3 mb-1 text-xs font-semibold">
          <div className="flex-1 pl-7"></div>
          <div className={`w-[27%] text-right pr-2 ${recommended === 'new' ? 'text-indigo-600' : 'text-gray-400'}`}>
            New Regime {recommended === 'new' && '✓'}
          </div>
          <div className={`w-[27%] text-right pr-2 ${recommended === 'old' ? 'text-indigo-600' : 'text-gray-400'}`}>
            Old Regime {recommended === 'old' && '✓'}
          </div>
        </div>

        <SectionHeader step="1" label="Your total income" />
        <Row label="Gross Income" newVal={fmt(n.grossIncome)} oldVal={fmt(o.grossIncome)} />

        <SectionHeader step="2" label="Subtract deductions" />
        <Row label="Standard Deduction" newVal="− ₹75,000" oldVal="− ₹50,000" deduction />
        
        {o.professionalTaxDeduction > 0 && <Row label="Professional Tax" newVal="——" oldVal={`− ${fmt(o.professionalTaxDeduction)}`} deduction dimNew />}
        <Row label="HRA Exemption" newVal="——" oldVal={`− ${fmt(o.deductionHRA || 0)}`} deduction dimNew />
        <Row label="Section 80C" newVal="——" oldVal={`− ${fmt(o.deduction80C || 0)}`} deduction dimNew />
        
        {o.deduction80D > 0 && <Row label="Health Insurance (80D)" newVal="——" oldVal={`− ${fmt(o.deduction80D)}`} deduction dimNew />}
        {o.deductionPersonalNPS > 0 && <Row label="Personal NPS (80CCD1B)" newVal="——" oldVal={`− ${fmt(o.deductionPersonalNPS)}`} deduction dimNew />}
        
        {(n.deductionEmployerNPS > 0 || o.deductionEmployerNPS > 0) && (
          <Row label="Employer NPS (80CCD2)" newVal={`− ${fmt(n.deductionEmployerNPS)}`} oldVal={`− ${fmt(o.deductionEmployerNPS)}`} deduction />
        )}
        
        {o.deductionHomeLoanInterest > 0 && <Row label="Home Loan (24b)" newVal="——" oldVal={`− ${fmt(o.deductionHomeLoanInterest)}`} deduction dimNew />}
        {o.deduction80TTA_TTB > 0 && <Row label="Savings Interest (80TTA/TTB)" newVal="——" oldVal={`− ${fmt(o.deduction80TTA_TTB)}`} deduction dimNew />}

        <SectionHeader step="3" label="Taxable income" />
        <ResultRow label="Taxable Income" newVal={fmt(n.taxableIncome)} oldVal={fmt(o.taxableIncome)} isWinner={recommended} />

        <SectionHeader step="4" label="Apply tax slabs" />
        <div className="grid grid-cols-2 gap-2 mt-2 mb-3 pl-7">
          <SlabTable label="New Slabs" slabRows={newSlabRows} totalTax={n.slabTax} isWinner={recommended === 'new'} />
          <SlabTable label="Old Slabs" slabRows={oldSlabRows} totalTax={o.slabTax} isWinner={recommended === 'old'} />
        </div>

        <Row label="87A Rebate" newVal={n.rebate > 0 ? `− ${fmt(n.rebate)}` : "₹0"} oldVal={o.rebate > 0 ? `− ${fmt(o.rebate)}` : "₹0"} deduction={n.rebate > 0 || o.rebate > 0} />
        
        {n.marginalRelief > 0 && <Row label="Marginal Relief" newVal={`− ${fmt(n.marginalRelief)}`} oldVal="——" deduction />}
        
        {(n.rebate > 0 || o.rebate > 0 || n.marginalRelief > 0) && (
          <div className="flex border-b border-gray-50/50 py-1.5 pl-7">
            <div className="flex-1 pr-3 text-xs font-semibold text-gray-700">Tax after rebate</div>
            <div className={`w-[27%] shrink-0 text-right pr-2 text-xs font-semibold ${newTaxAfterRebate === 0 ? 'text-green-600' : 'text-gray-700'}`}>
              {newTaxAfterRebate === 0 ? "₹0 — no tax" : fmt(newTaxAfterRebate)}
            </div>
            <div className={`w-[27%] shrink-0 text-right pr-2 text-xs font-semibold ${oldTaxAfterRebate === 0 ? 'text-green-600' : 'text-gray-700'}`}>
              {oldTaxAfterRebate === 0 ? "₹0 — no tax" : fmt(oldTaxAfterRebate)}
            </div>
          </div>
        )}

        <Row label="4% Health & Education Cess" newVal={`+ ${fmt(n.cess)}`} oldVal={`+ ${fmt(o.cess)}`} />
        {(newTaxAfterRebate === 0 || oldTaxAfterRebate === 0) && (
          <div className="text-[10px] text-gray-400 italic pl-7 mb-2">Cess is 4% of tax after rebate — when tax is zero, cess is also zero.</div>
        )}

        <ResultRow label="Total Tax Payable" newVal={fmt(n.totalTax)} oldVal={fmt(o.totalTax)} isWinner={recommended} final />

        <p className="text-[10px] text-gray-400 mt-4 leading-relaxed">
          Green amounts (−) reduce your taxable income. Deduction caps already applied. "——" = not available in that regime.
        </p>
      </div>
    </div>
  );
}
