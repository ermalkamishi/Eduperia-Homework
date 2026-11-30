import { useState } from 'react';

function SmartCounter() {
  const [count, setCount] = useState(0);

  return (
    <div className="mx-auto my-6 max-w-xs rounded-xl bg-gray-50 p-6 text-center text-gray-800 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold">Smart Counter</h2>
      <div className="mb-4 flex items-center justify-center gap-4">
        <button
          className="h-10 w-10 rounded-lg bg-indigo-600 text-xl text-white hover:bg-indigo-700 active:scale-95"
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
        <p className="min-w-24 text-xl font-bold">Count: {count}</p>
        <button
          className="h-10 w-10 rounded-lg bg-indigo-600 text-xl text-white hover:bg-indigo-700 active:scale-95"
          onClick={() => setCount(count + 1)}
        >
          +
        </button>
      </div>
      <button
        className="rounded-lg border border-gray-300 bg-white px-5 py-2 text-gray-700 hover:bg-gray-100"
        onClick={() => setCount(0)}
      >
        Reset
      </button>
    </div>
  );
}
export default SmartCounter;
