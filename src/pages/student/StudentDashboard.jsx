import { BookOpen, TrendingUp, Clock, Flame } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { studentDashboardData, allCourses } from "../../data/learnTrackData";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const enrolled = allCourses.filter((c) => c.enrolled).slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Enrolled Courses</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{studentDashboardData.enrolledCourses}</p>
          </div>
          <div className="p-3 bg-indigo-50 text-[#4F46E5] rounded-lg"><BookOpen className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500">Overall Progress</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{studentDashboardData.overallProgress}%</p>
            </div>
            <div className="p-3 bg-emerald-50 text-[#10B981] rounded-lg"><TrendingUp className="w-5 h-5" /></div>
          </div>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3">
            <div className="bg-[#10B981] h-1.5 rounded-full" style={{ width: `${studentDashboardData.overallProgress}%` }} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Pending Assignments</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">{studentDashboardData.pendingAssignments}</p>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Daily Study Streak</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-2xl font-bold text-slate-900">{studentDashboardData.streakDays} Days</p>
              <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">Active</span>
            </div>
          </div>
          <div className="p-3 bg-orange-50 text-orange-500 rounded-lg"><Flame className="w-5 h-5" /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Weekly Study Activity (Minutes)</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={studentDashboardData.weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: "#F8FAFC" }} />
                <Bar dataKey="minutes" name="Study Minutes" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Continue Learning</h2>
          <div className="space-y-4">
            {enrolled.map((course) => (
              <div key={course.id} className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 space-y-2.5">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="text-sm font-semibold text-slate-800 leading-snug">{course.title}</h3>
                  <Link
                    to="/student/learning"
                    className="px-2.5 py-1 bg-[#4F46E5] text-white text-xs font-medium rounded-md hover:bg-indigo-700 shrink-0"
                  >
                    Resume
                  </Link>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-slate-500 mb-1">
                    <span>Progress</span>
                    <span className="font-semibold text-slate-700">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 h-1.5 rounded-full">
                    <div className="bg-[#10B981] h-1.5 rounded-full" style={{ width: `${course.progress}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
