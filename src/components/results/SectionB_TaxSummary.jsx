import { fmt } from '../../utils';

function TDSMessage({ tds }) {
  if (!tds) return null;
  if (tds.type === 'refund') {
    return (
      <div className="bg-green-50 border border-green-200 p-3 rounded-xl flex items-start gap-3 mt-4">
        <span className="text-green-600 mt-0.5">💸</span>
        <div>
          <h4 className="text-sm font-bold text-green-900">You will get a refund!</h4>
          <p className="text-xs text-green-800 mt-0.5">You've paid {fmt(tds.amount)} more in TDS than your actual tax. You can claim this back when you file your return.</p>
        </div>
      </div>
    );
  }
  if (tds.type === 'payable') {
    return (
      <div className="bg-red-50 border border-red-200 p-3 rounded-xl flex items-start gap-3 mt-4">
        <span className="text-red-600 mt-0.5">⚠️</span>
        <div>
          <h4 className="text-sm font-bold text-red-900">Balance Tax Due</h4>
          <p className="text-xs text-red-800 mt-0.5">You still need to pay {fmt(tds.amount)} before filing your return.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-gray-50 border border-gray-200 p-3 rounded-xl flex items-start gap-3 mt-4">
      <span className="text-gray-500 mt-0.5">✅</span>
      <div>
        <h4 className="text-sm font-bold text-gray-900">Tax is settled</h4>
        <p className="text-xs text-gray-600 mt-0.5">Your TDS perfectly matches your tax liability. Nothing more to pay.</p>
      </div>
    </div>
  );
}

export default function SectionB_TaxSummary({ results, data }) {
  if (!results) return null;
  const { newRegime, oldRegime, recommended, tds, tdsDeducted, bankTDS } = results;
  const isNew = recommended === 'new';

  const totalTDS = (tdsDeducted || 0) + (bankTDS || 0);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-6">
      <h3 className="text-lg font-bold text-gray-900 mb-4">Your Tax Summary</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center text-center ${isNew ? 'border-indigo-500 bg-indigo-50 shadow-sm relative' : 'border-gray-100 bg-gray-50 opacity-70'}`}>
          {isNew && (
            <div className="absolute -top-3 bg-indigo-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <svg className="w-3 h-3 text-yellow-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              Best
            </div>
          )}
          <span className={`text-xs font-semibold uppercase tracking-wide mb-1 ${isNew ? 'text-indigo-600' : 'text-gray-500'}`}>New Regime</span>
          <span className={`text-xl font-black ${isNew ? 'text-indigo-900' : 'text-gray-900'}`}>{fmt(newRegime.totalTax)}</span>
        </div>

        <div className={`p-4 rounded-xl border-2 flex flex-col items-center justify-center text-center ${!isNew ? 'border-emerald-500 bg-emerald-50 shadow-sm relative' : 'border-gray-100 bg-gray-50 opacity-70'}`}>
          {!isNew && (
            <div className="absolute -top-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm">
              <svg className="w-3 h-3 text-yellow-300" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              Best
            </div>
          )}
          <span className={`text-xs font-semibold uppercase tracking-wide mb-1 ${!isNew ? 'text-emerald-600' : 'text-gray-500'}`}>Old Regime</span>
          <span className={`text-xl font-black ${!isNew ? 'text-emerald-900' : 'text-gray-900'}`}>{fmt(oldRegime.totalTax)}</span>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-100">
        <div className="flex justify-between items-center text-sm">
          <span className="text-gray-600">Total Tax Deducted (TDS)</span>
          <span className="font-semibold text-gray-900">{fmt(totalTDS)}</span>
        </div>
        {(bankTDS > 0 && tdsDeducted > 0) && (
          <div className="text-xs text-gray-400 text-right mt-1">
            (Employer: {fmt(tdsDeducted)} + Bank: {fmt(bankTDS)})
          </div>
        )}
      </div>

      <p className="text-xs text-gray-500 mt-4 text-center">Refund or balance due is calculated against the <strong>{isNew ? 'New' : 'Old'} Regime</strong> (the one we recommend for you).</p>

      {data.hasTDS && <TDSMessage tds={tds} />}

      {(tds?.type === 'payable' && tds.amount >= 10000 && data.hasOtherIncome && Number(data.fdInterest) > 0) && (
        <div className="mt-3 text-[11px] text-gray-500 leading-relaxed italic border-l-2 border-gray-300 pl-3">
          <strong>Note:</strong> Since your balance tax due is ₹10,000 or more, you may be liable to pay Advance Tax. Unpaid advance tax attracts interest under Section 234B/234C. This often happens with FD interest.
        </div>
      )}
    </div>
  );
}
