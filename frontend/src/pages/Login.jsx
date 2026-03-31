import { useState } from "react";

export default function Login() {
  const [role, setRole] = useState("student");

  const handleLogin = () => {
    window.location.href = `http://localhost:5000/api/auth/google?role=${role}`;
  };

  return (
    <div className="h-screen flex justify-center items-center bg-blue-600">
        <div className="bg-white p-10 rounded-xl shadow-2xl text-center w-full max-w-md">
            <h1 className="text-3xl font-bold text-blue-600 mb-4">CredCheck</h1>
            <p className="text-gray-600 mb-6">Verify Certificates with Ease</p>

            <div className="mb-6 text-left">
                <label htmlFor="role" className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Role
                </label>
                <select
                    id="role"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="student">Student</option>
                    <option value="verifier">Verifier</option>
                </select>
                <p className="text-xs text-gray-500 mt-2">Admin access cannot be selected here and must be assigned manually.</p>
            </div>

            <button onClick={handleLogin} className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-bold transition-all transform hover:scale-105">
                Login with Google
            </button>
        </div>
    </div>
  );
}
