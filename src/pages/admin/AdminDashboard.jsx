import { Users, BookOpen, TrendingUp, ShieldAlert } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { adminStats, userGrowthChart, initialPlatformUsers } from "../../data/learnTrackData";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const pendingUsers = initialPlatformUsers.filter((u) => u.status === "PENDING");

  return (
    <div className="space-y-6">
      {/* 4 Platform KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Platform Users</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{adminStats.totalUsers}</p>
          </div>
          <div className="p-3 bg-indigo-50 text-[#4F46E5] rounded-lg"><Users className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Published Courses</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{adminStats.activeCourses}</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><BookOpen className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Avg Platform Completion</p>
            <p className="text-2xl font-bold text-[#10B981] mt-1">{adminStats.platformCompletion}%</p>
          </div>
          <div className="p-3 bg-emerald-50 text-[#10B981] rounded-lg"><TrendingUp className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Pending Approvals</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-2xl font-bold text-slate-900">{pendingUsers.length}</p>
              <span className="px-2 py-0.5 bg-rose-100 text-rose-700 text-xs font-bold rounded-full">Action</span>
            </div>
          </div>
          <div className="p-3 bg-rose-50 text-rose-600 rounded-lg"><ShieldAlert className="w-5 h-5" /></div>
        </div>
      </div>

      {/* Middle Row: Growth Chart + Pending Instructor Approvals */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="text-base font-bold text-slate-900 mb-4">Platform User Growth</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userGrowthChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="students" name="Students" stroke="#4F46E5" strokeWidth={2.5} />
                <Line type="monotone" dataKey="instructors" name="Instructors" stroke="#10B981" strokeWidth={2.5} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-slate-900">Instructor Verification Queue</h2>
            <Link to="/admin/users" className="text-xs font-semibold text-[#4F46E5] hover:underline">
              Manage All →
            </Link>
          </div>

          <div className="space-y-3">
            {pendingUsers.map((u) => (
              <div key={u.id} className="p-3.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{u.name}</p>
                  <p className="text-xs text-slate-500">{u.email} • Joined {u.joined}</p>
                </div>
                <Link
                  to="/admin/users"
                  className="px-3 py-1.5 bg-[#4F46E5] text-white text-xs font-semibold rounded-lg hover:bg-indigo-700"
                >
                  Review
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
