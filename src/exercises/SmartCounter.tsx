import { useState } from "react";

function SmartCounter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const countColor = count >= 15 ? "red" : "green";


  return (
    <div className="w-80 rounded-xl bg-gray-50 p-6 text-center shadow-md">
      <h1 className="mb-6 text-6xl font-bold" style={{ color: countColor }}>
        {count}
      </h1>

      <div className="mb-4 flex justify-center gap-2">
        <button
          type="button"
          className="rounded-md border border-indigo-400 bg-white px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-50"
          onClick={() => setStep(1)}
        >
          Step 1 
        </button>
        <button
          type="button"
          className="rounded-md border border-indigo-400 bg-white px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-50"
          onClick={() => setStep(5)}
        >
          Step 5 
        </button>
        <button
          type="button"
          className="rounded-md border border-indigo-400 bg-white px-3 py-1 text-sm text-indigo-700 hover:bg-indigo-50"
          onClick={() => setStep(10)}
        >
          Step 10 
        </button>
      </div>

      <div className="flex justify-center gap-2">
        <button
          type="button"
          disabled={count === 0}
          className="h-10 w-10 rounded-lg bg-indigo-600 text-xl text-white hover:bg-indigo-700 active:scale-95"
          onClick={() => setCount((prev) => Math.max(prev - step, 0))}
        >
          -
        </button>
        <button
          type="button"
          disabled={count === 20}
          className="h-10 w-10 rounded-lg bg-indigo-600 text-xl text-white hover:bg-indigo-700 active:scale-95"
          onClick={() => setCount((prev) => Math.min(prev + step, 20))}
        >
          +
        </button>
        <button
          type="button"
          className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-gray-700 hover:bg-gray-100"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default SmartCounter;
