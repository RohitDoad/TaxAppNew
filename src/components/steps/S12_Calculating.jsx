import { useEffect, useRef, useState } from 'react';
import { computeTax } from '../../taxEngine';

const STEPS = [
  "Adding up all your income",
  "Applying your salary components",
  "Computing old regime with all deductions",
  "Computing new regime",
  "Comparing both regimes",
  "Finding the best option for you"
];

export default function S12_Calculating({ data, goNext, setResults }) {
  const [activeStep, setActiveStep] = useState(0);
  const [doneSteps, setDoneSteps] = useState([]);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;

    STEPS.forEach((_, i) => {
      setTimeout(() => {
        setActiveStep(i);
        setDoneSteps(prev => [...prev, i - 1]);
      }, i * 380);
    });

    const totalDelay = STEPS.length * 380 + 300;
    setTimeout(() => {
      setDoneSteps(STEPS.map((_, i) => i));
      const results = computeTax(data);
      setResults(results);
      setTimeout(goNext, 400);
    }, totalDelay);
  }, [data, goNext, setResults]);

  return (
    <div className="flex flex-col min-h-screen items-center justify-center px-4 bg-[#FAFAFA]">
      <div className="max-w-sm w-full space-y-8">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full border-4 border-indigo-100 border-t-indigo-600 animate-spin mb-6"></div>
          <h1 className="text-xl font-bold text-gray-900 text-center">Crunching your numbers...</h1>
          <p className="text-sm text-gray-500 mt-1 text-center">This will take just a moment</p>
        </div>

        <div className="space-y-3">
          {STEPS.map((label, i) => {
            const isDone = doneSteps.includes(i);
            const isActive = activeStep === i && !isDone;
            const isUpcoming = !isDone && !isActive;

            return (
              <div key={i} className={`flex items-center gap-3 transition-opacity duration-300 ${isUpcoming ? 'opacity-30' : 'opacity-100'}`}>
                {isDone ? (
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center shrink-0">
                    <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                ) : isActive ? (
                  <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                  </div>
                ) : (
                  <div className="w-5 h-5 rounded-full bg-gray-200 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                  </div>
                )}
                <span className={`text-sm ${isDone ? 'text-green-700 font-medium' : isActive ? 'text-indigo-700 font-medium' : 'text-gray-400'}`}>
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
