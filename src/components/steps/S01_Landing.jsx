export default function S01_Landing({ goNext }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col">
      <header className="w-full max-w-6xl mx-auto px-6 sm:px-10 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-gray-900 tracking-tight">TaxClarity</span>
        </div>
        <span className="text-xs font-medium text-gray-500 bg-gray-100 rounded-full px-3 py-1">FY 2025-26</span>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 sm:px-10 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-100 rounded-full px-3 py-1 w-fit mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
              Know. Compare. Save.
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-[1.1] tracking-tight mb-5">
              Find out <span className="text-indigo-600 underline decoration-indigo-200 decoration-4 underline-offset-4">which tax regime</span> saves you more money this year.
            </h1>
            
            <p className="text-base sm:text-lg text-gray-500 leading-relaxed mb-8 max-w-md">
              Answer a few simple questions about your salary and expenses. We'll compare both tax regimes and show you which one saves you more money — with a clear rupee-by-rupee estimate.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                <span>⏱</span> 2 min
              </div>
              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                <span>🔒</span> 100% Free
              </div>
              <div className="flex items-center gap-1.5 text-sm font-medium text-gray-600">
                <span>🛡</span> Private
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <button 
                onClick={goNext}
                className="bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3.5 px-7 rounded-2xl text-sm transition-colors shadow-md shadow-indigo-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 flex items-center gap-2"
              >
                Start calculation
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
            
            <p className="mt-4 text-xs text-gray-400">Built for salaried individuals only · FY 2025-26</p>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-indigo-100 rounded-3xl blur-3xl opacity-40 scale-95 translate-y-4"></div>
            <div className="relative bg-white rounded-3xl shadow-xl shadow-gray-200/80 border border-gray-100 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Your Tax Summary</h3>
              <div className="bg-indigo-600 text-white rounded-2xl p-4 mb-4">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1 bg-indigo-500 text-indigo-100 mb-2">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                  Recommended for you
                </div>
                <h4 className="text-xl font-bold mb-1">New Tax Regime</h4>
                <p className="text-sm text-indigo-200 mb-1">You save</p>
                <p className="text-3xl font-black">₹18,540</p>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-gray-50 border border-indigo-200 rounded-xl p-3">
                  <p className="text-xs text-gray-500 font-semibold mb-1">NEW REGIME</p>
                  <p className="text-sm font-bold text-indigo-700">₹82,460</p>
                </div>
                <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-3">
                  <p className="text-xs text-gray-400 font-semibold mb-1">OLD REGIME</p>
                  <p className="text-sm font-bold text-gray-600">₹1,01,000</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 lg:mt-28 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {["Old vs New Regime Comparison", "Exact Amount You Save", "Refund or Tax Due", "Plain English, No CA Jargon"].map((f, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
              <p className="text-sm font-semibold text-gray-800">{f}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
