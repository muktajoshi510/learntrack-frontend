import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Eye,
  EyeOff,
  BookOpen,
  Presentation,
  ShieldCheck,
} from "lucide-react";
import toast from "react-hot-toast";

export default function Login() {
  const [role, setRole] = useState("STUDENT");
  const [email, setEmail] = useState("aarav@example.com");
  const [password, setPassword] = useState("123456");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  // Automatically update placeholder/demo email when switching role tabs
  const handleRoleChange = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === "STUDENT") setEmail("aarav@example.com");
    else if (selectedRole === "INSTRUCTOR") setEmail("prof@example.com");
    else setEmail("admin@example.com");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (role === "ADMIN") {
      toast.success("Signed in as System Admin!");
      navigate("/admin/dashboard");
    } else if (role === "INSTRUCTOR") {
      toast.success("Signed in as Prof. Deshmukh!");
      navigate("/instructor/dashboard");
    } else {
      toast.success("Signed in as Aarav Sharma!");
      navigate("/student/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-[#4F46E5]">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Welcome back to LearnTrack
          </h1>
          <p className="text-sm text-slate-500">
            Select your role and sign in to continue
          </p>
        </div>

        {/* Role Selector Tabs (3 Clickable Cards) */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => handleRoleChange("STUDENT")}
            className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 transition ${
              role === "STUDENT"
                ? "border-[#4F46E5] bg-indigo-50/60 text-[#4F46E5]"
                : "border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            <BookOpen className="w-5 h-5" />
            <span className="text-xs font-semibold">Student</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange("INSTRUCTOR")}
            className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 transition ${
              role === "INSTRUCTOR"
                ? "border-[#4F46E5] bg-indigo-50/60 text-[#4F46E5]"
                : "border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            <Presentation className="w-5 h-5" />
            <span className="text-xs font-semibold">Instructor</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange("ADMIN")}
            className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1.5 transition ${
              role === "ADMIN"
                ? "border-[#4F46E5] bg-indigo-50/60 text-[#4F46E5]"
                : "border-slate-200 text-slate-600 hover:border-slate-300"
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            <span className="text-xs font-semibold">Admin</span>
          </button>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#4F46E5] hover:bg-indigo-700 text-white font-medium rounded-lg text-sm transition"
          >
            Sign In as {role.charAt(0) + role.slice(1).toLowerCase()}
          </button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#4F46E5] font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
