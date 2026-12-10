import { useState } from "react";
import {
  BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";
import { Search, Mail } from "lucide-react";
import { courseEnrollmentChart, scoreDistributionChart, enrolledStudentsPerformance } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function Analytics() {
  const [search, setSearch] = useState("");

  const filteredStudents = enrolledStudentsPerformance.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h3 className="text-base font-bold text-slate-900 mb-4">Course Enrollment & Completion</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={courseEnrollmentChart}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="course" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="enrolled" name="Total Enrolled" fill="#4F46E5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#10B981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200">
          <h3 className="text-base font-bold text-slate-900 mb-4">Assignment Score Distribution</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={scoreDistributionChart}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                >
                  {scoreDistributionChart.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200 flex flex-wrap justify-between items-center gap-4">
          <h3 className="text-base font-bold text-slate-900">Enrolled Students Performance</h3>
          <div className="relative w-72">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search student name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Student Name & Email</th>
              <th className="p-4">Course</th>
              <th className="p-4">Lesson Progress</th>
              <th className="p-4">Avg Score</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filteredStudents.map((s) => {
              const needsAttention = s.avgScore < 50;
              return (
                <tr key={s.id}>
                  <td className="p-4">
                    <p className="font-semibold text-slate-800">{s.name}</p>
                    <p className="text-xs text-slate-400">{s.email}</p>
                  </td>
                  <td className="p-4 text-slate-600">{s.course}</td>
                  <td className="p-4 w-44">
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-slate-200 h-2 rounded-full">
                        <div className="bg-[#4F46E5] h-2 rounded-full" style={{ width: `${s.progress}%` }} />
                      </div>
                      <span className="text-xs font-semibold">{s.progress}%</span>
                    </div>
                  </td>
                  <td className="p-4 font-bold text-slate-900">{s.avgScore}%</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        needsAttention ? "bg-red-100 text-red-700" : "bg-emerald-100 text-[#10B981]"
                      }`}
                    >
                      {needsAttention ? "Needs Attention" : "Good"}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      onClick={() => toast.success(`Reminder email sent to ${s.email}!`)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg"
                    >
                      <Mail className="w-3.5 h-3.5" /> Send Reminder Email
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
