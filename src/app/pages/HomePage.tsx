import { useNavigate } from "react-router";

export function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md w-full">
        {/* Title */}
        <div className="space-y-3">
          <h1 className="text-4xl md:text-5xl">
            Career Assessment Tool 🎯
          </h1>
          <p className="text-xl text-gray-600">
            Discover your future career path
          </p>
        </div>

        {/* Buttons */}
        <div className="space-y-4 pt-4">
          <button
            onClick={() => navigate("/student-login")}
            className="w-full py-4 px-6 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 text-lg shadow-sm"
          >
            <span>👨‍🎓</span>
            <span>Student Login</span>
          </button>

          <button
            onClick={() => navigate("/admin-login")}
            className="w-full py-4 px-6 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-3 text-lg shadow-sm"
          >
            <span>🔐</span>
            <span>Admin Login</span>
          </button>
        </div>
      </div>
    </div>
  );
}
