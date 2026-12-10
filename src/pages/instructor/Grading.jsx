import { useState } from "react";
import { ExternalLink, X } from "lucide-react";
import { instructorSubmissions } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function Grading() {
  const [submissions, setSubmissions] = useState(instructorSubmissions);
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const [activeSub, setActiveSub] = useState(null);
  const [marks, setMarks] = useState("");
  const [feedback, setFeedback] = useState("");

  const filtered = submissions.filter(
    (s) =>
      (courseFilter === "All" || s.course === courseFilter) &&
      s.status === statusFilter
  );

  const openDrawer = (sub) => {
    setActiveSub(sub);
    setMarks(sub.marks || "");
    setFeedback(sub.feedback || "");
  };

  const handleSaveGrade = (e) => {
    e.preventDefault();
    const num = Number(marks);
    if (num < 0 || num > activeSub.maxMarks) {
      return toast.error(`Marks must be between 0 and ${activeSub.maxMarks}`);
    }
    setSubmissions(
      submissions.map((s) =>
        s.id === activeSub.id ? { ...s, status: "GRADED", marks: num, feedback } : s
      )
    );
    setActiveSub(null);
    toast.success("Grade saved & student notified via email!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-4">
        <select
          value={courseFilter}
          onChange={(e) => setCourseFilter(e.target.value)}
          className="px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
        >
          <option value="All">All Courses</option>
          <option value="Java Full Stack with Spring Boot">Java Full Stack with Spring Boot</option>
          <option value="React & Tailwind SaaS UI">React & Tailwind SaaS UI</option>
        </select>

        <div className="flex gap-2">
          <button
            onClick={() => setStatusFilter("PENDING")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
              statusFilter === "PENDING" ? "bg-[#4F46E5] text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            Pending Review
          </button>
          <button
            onClick={() => setStatusFilter("GRADED")}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold ${
              statusFilter === "GRADED" ? "bg-[#10B981] text-white" : "bg-slate-100 text-slate-600"
            }`}
          >
            Graded
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Student Name</th>
              <th className="p-4">Course & Assignment</th>
              <th className="p-4">Submitted Date</th>
              <th className="p-4">Student Work</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {filtered.map((sub) => (
              <tr key={sub.id}>
                <td className="p-4 font-semibold text-slate-800">{sub.studentName}</td>
                <td className="p-4">
                  <p className="font-medium text-slate-800">{sub.assignment}</p>
                  <p className="text-xs text-slate-500">{sub.course}</p>
                </td>
                <td className="p-4 text-slate-600 text-xs">{sub.submittedDate}</td>
                <td className="p-4">
                  <a
                    href={sub.link}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    Open Drive/GitHub Link <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      sub.status === "GRADED" ? "bg-emerald-100 text-[#10B981]" : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {sub.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => openDrawer(sub)}
                    className="px-3.5 py-1.5 bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"
                  >
                    {sub.status === "GRADED" ? "Edit Grade" : "Grade"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {activeSub && (
        <div className="fixed inset-0 bg-slate-900/40 flex justify-end z-50">
          <div className="bg-white w-full max-w-md h-full p-6 flex flex-col justify-between shadow-xl">
            <form onSubmit={handleSaveGrade} className="space-y-5">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="text-lg font-bold text-slate-900">Grade Submission</h3>
                <button type="button" onClick={() => setActiveSub(null)}><X className="w-5 h-5 text-slate-400" /></button>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl space-y-1">
                <p className="text-xs text-slate-500">Student</p>
                <p className="font-bold text-slate-900">{activeSub.studentName}</p>
                <p className="text-xs text-slate-600 pt-1">{activeSub.assignment}</p>
                <a href={activeSub.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#4F46E5] pt-2">
                  View Submitted Repository / Drive <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Marks Awarded (0 – {activeSub.maxMarks})
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  max={activeSub.maxMarks}
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Instructor Feedback</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Write constructive feedback..."
                  value={feedback}
                  onChange={(e) => setFeedback(e.target.value)}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-[#10B981] hover:bg-emerald-600 text-white font-semibold rounded-lg text-sm"
              >
                Save Grade & Notify Student
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
