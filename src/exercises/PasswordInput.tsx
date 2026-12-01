/*
  How many pieces of state do we need for 3b? -> 2

  1. password : what the user has typed. It changes when the user types,
     and React has to re-render to show the new value and the right message.
  2. showPassword: whether the password is visible. It changes when the
     user clicks Show / Hide, and the inputs type has to update.

*/
import { useState } from "react";

function PasswordInput() {
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    return (
        <div className="w-96 rounded-xl bg-gray-50 p-6 text-left shadow-md">
            <h1 className="mb-4 text-center text-2xl font-bold text-gray-800">Password Input</h1>

            <div className="flex gap-2">
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 focus:border-indigo-500 focus:outline-none"
                />
                <button
                    type="button"
                    className="w-20 rounded-lg bg-indigo-600 px-3 font-medium text-white hover:bg-indigo-700"
                    onClick={() => setShowPassword(!showPassword)}
                >
                    {showPassword ? "Hide" : "Show"}
                </button>
            </div>

            {password.length > 0 && password.length < 8 && (
                <p className="mt-3 text-sm text-red-600">
                    Password must be at least 8 characters
                </p>
            )}

            {password.length >= 8 && (
                <p className="mt-3 text-sm text-green-600">✅ Strong enough</p>
            )}
        </div>
    );
}

export default PasswordInput;
