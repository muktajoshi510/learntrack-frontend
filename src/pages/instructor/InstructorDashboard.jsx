import { BookOpen, Users, Clock, Award, Plus } from "lucide-react";
import { instructorActivityFeed, instructorSubmissions } from "../../data/learnTrackData";
import { Link } from "react-router-dom";

export default function InstructorDashboard() {
  const pending = instructorSubmissions.filter((s) => s.status === "PENDING");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Total Courses</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">3</p>
          </div>
          <div className="p-3 bg-indigo-50 text-[#4F46E5] rounded-lg"><BookOpen className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Total Enrolled Students</p>
            <p className="text-2xl font-bold text-slate-900 mt-1">156</p>
          </div>
          <div className="p-3 bg-blue-50 text-blue-600 rounded-lg"><Users className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Pending Submissions</p>
            <div className="flex items-center gap-2 mt-1">
              <p className="text-2xl font-bold text-slate-900">{pending.length}</p>
              {pending.length > 0 && (
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">Action Needed</span>
              )}
            </div>
          </div>
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock className="w-5 h-5" /></div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Average Class Score</p>
            <p className="text-2xl font-bold text-[#10B981] mt-1">84%</p>
          </div>
          <div className="p-3 bg-emerald-50 text-[#10B981] rounded-lg"><Award className="w-5 h-5" /></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200">
          <h2 className="text-base font-semibold text-slate-900 mb-4">Recent Student Activity Feed</h2>
          <div className="space-y-4">
            {instructorActivityFeed.map((act) => (
              <div key={act.id} className="flex items-start gap-3 pb-3 border-b border-slate-100 last:border-0">
                <div className="w-2 h-2 rounded-full bg-[#4F46E5] mt-2 shrink-0" />
                <div>
                  <p className="text-sm text-slate-800">{act.text}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white p-6 rounded-xl border border-slate-200 space-y-5">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-semibold text-slate-900">Quick Actions & Queue</h2>
            <Link
              to="/instructor/courses"
              className="px-3 py-1.5 bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Create New Course
            </Link>
          </div>

          <div className="space-y-3">
            {pending.slice(0, 3).map((sub) => (
              <div key={sub.id} className="p-3.5 rounded-lg bg-slate-50 border border-slate-100 flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold text-slate-800">{sub.studentName}</p>
                  <p className="text-xs text-slate-500">{sub.assignment}</p>
                </div>
                <Link to="/instructor/grading" className="text-xs font-semibold text-[#4F46E5] hover:underline">
                  Grade Now →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
