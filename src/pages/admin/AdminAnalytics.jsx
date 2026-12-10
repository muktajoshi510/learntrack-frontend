import { Download } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { categoryPopularityChart, courseEnrollmentChart } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function AdminAnalytics() {
  const handleExportSystemCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Course,Total Enrolled,Completed Students"]
        .concat(courseEnrollmentChart.map((c) => `${c.course},${c.enrolled},${c.completed}`))
        .join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "LearnTrack_System_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Platform System Report downloaded!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-900">Global Platform Analytics</h2>
          <p className="text-xs text-slate-500">System-wide enrollment trends and top-performing courses</p>
        </div>
        <button
          onClick={handleExportSystemCSV}
          className="px-4 py-2 bg-[#4F46E5] hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2"
        >
          <Download className="w-4 h-4" /> Export System Report (CSV)
        </button>
      </div>

      {/* Category Popularity Chart */}
      <div className="bg-white p-6 rounded-xl border border-slate-200">
        <h3 className="text-base font-bold text-slate-900 mb-4">Enrollments by Course Category</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryPopularityChart}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="category" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="enrollments" name="Total Enrollments" fill="#4F46E5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Courses Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">Top Performing Courses</h3>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Course Name</th>
              <th className="p-4">Total Enrolled</th>
              <th className="p-4">Completed</th>
              <th className="p-4">Completion Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {courseEnrollmentChart.map((row, idx) => {
              const rate = Math.round((row.completed / row.enrolled) * 100);
              return (
                <tr key={idx}>
                  <td className="p-4 font-semibold text-slate-800">{row.course}</td>
                  <td className="p-4 text-slate-600">{row.enrolled}</td>
                  <td className="p-4 text-slate-600">{row.completed}</td>
                  <td className="p-4 font-bold text-[#10B981]">{rate}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
