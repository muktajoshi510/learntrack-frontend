import { Download, Mail } from "lucide-react";
import { studentReportsList } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function MyReports() {
  const handleDownloadCSV = () => {
    const csvContent =
      "data:text/csv;charset=utf-8," +
      ["Course Name,Lessons Completed,Assignments Graded,Average Score,Status"]
        .concat(studentReportsList.map((r) => `${r.course},${r.lessons},${r.graded},${r.avgScore},${r.status}`))
        .join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "LearnTrack_Academic_Report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV Report downloaded!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
        <h2 className="text-lg font-bold text-slate-900">Academic Performance & Study Reports</h2>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleDownloadCSV}
            className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> Download CSV Report
          </button>
          <button
            onClick={() => toast.success("Report emailed!")}
            className="px-4 py-2 bg-[#4F46E5] hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-2"
          >
            <Mail className="w-4 h-4" /> Email My Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Average Assignment Score</p>
          <p className="text-2xl font-bold text-[#10B981] mt-1">90%</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Total Lessons Completed</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">22 Lessons</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200">
          <p className="text-xs text-slate-500">Total Study Hours</p>
          <p className="text-2xl font-bold text-[#4F46E5] mt-1">34.5 Hours</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Course Name</th>
              <th className="p-4">Lessons Completed</th>
              <th className="p-4">Assignments Graded</th>
              <th className="p-4">Average Score</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {studentReportsList.map((row) => (
              <tr key={row.id}>
                <td className="p-4 font-semibold text-slate-800">{row.course}</td>
                <td className="p-4 text-slate-600">{row.lessons}</td>
                <td className="p-4 text-slate-600">{row.graded}</td>
                <td className="p-4 font-bold text-slate-900">{row.avgScore}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      row.status === "Completed"
                        ? "bg-emerald-100 text-[#10B981]"
                        : "bg-indigo-50 text-[#4F46E5]"
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
