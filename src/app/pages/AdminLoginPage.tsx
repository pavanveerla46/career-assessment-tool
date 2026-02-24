import { useState } from "react";
import { useNavigate } from "react-router";

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock admin login - in a real app, this would authenticate
    if (username && password) {
      alert(`Admin login attempted with username: ${username}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 px-4 py-2 bg-white hover:bg-gray-50 rounded-lg shadow-md transition-colors flex items-center gap-2 text-gray-700 border border-gray-200"
      >
        <span>←</span>
        <span>Back</span>
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8 md:p-12 w-full max-w-md border border-gray-200">
        <div className="space-y-6">
          {/* Title */}
          <h1 className="text-3xl text-center">
            🔐 Admin Login
          </h1>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label htmlFor="username" className="block text-sm text-gray-700">
                Username
              </label>
              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="block text-sm text-gray-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-6 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors shadow-md"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}