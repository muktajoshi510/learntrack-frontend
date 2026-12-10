import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, BookOpen, Presentation, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";

export default function Register() {
  const [role, setRole] = useState("STUDENT");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    toast.success(`Account created as ${role}!`);

    if (role === "ADMIN") {
      navigate("/admin/dashboard");
    } else if (role === "INSTRUCTOR") {
      navigate("/instructor/dashboard");
    } else {
      navigate("/student/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-indigo-50 text-[#4F46E5]">
            <GraduationCap className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900">
            Create your LearnTrack account
          </h1>
          <p className="text-sm text-slate-500">
            Choose your role to get started
          </p>
        </div>

        {/* 3 Role Selector Cards */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setRole("STUDENT")}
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
            onClick={() => setRole("INSTRUCTOR")}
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
            onClick={() => setRole("ADMIN")}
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

        <form onSubmit={handleRegister} className="space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              type="text"
              required
              placeholder="Aarav Sharma"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="aarav@example.com"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-[#4F46E5] hover:bg-indigo-700 text-white font-medium rounded-lg text-sm transition mt-2"
          >
            Create {role.charAt(0) + role.slice(1).toLowerCase()} Account
          </button>
        </form>

        <p className="text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#4F46E5] font-semibold hover:underline"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
