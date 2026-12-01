import { useState } from 'react';

function ThemeBox() {
  const [isDark, setIsDark] = useState(false);

  const boxStyle = {
    backgroundColor: isDark ? 'black' : 'white',
    color: isDark ? 'white' : 'black',
  };

  return (
    <div className="w-96 rounded-xl border border-gray-300 p-6 text-center shadow-md" style={boxStyle}>
      <h1 className="mb-4 text-2xl font-bold">Theme Box</h1>
      <p className="mb-4">
        This is a simple theme box component where you can switch between light and dark themes.
      </p>
      <button
        type="button"
        className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
        onClick={() => setIsDark(!isDark)}
      >
        {isDark ? 'Switch to light' : 'Switch to dark'}
      </button>
    </div>
  );
}

export default ThemeBox;
