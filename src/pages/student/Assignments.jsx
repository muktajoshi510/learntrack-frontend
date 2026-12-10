import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { initialAssignments } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function Assignments() {
  const [assignments, setAssignments] = useState(initialAssignments);
  const [tab, setTab] = useState("ALL");
  const [links, setLinks] = useState({});

  const filtered = assignments.filter((a) => tab === "ALL" || a.status === tab);

  const handleSubmitLink = (id) => {
    const url = links[id];
    if (!url) return toast.error("Please paste a valid Google Drive or GitHub link");
    setAssignments(
      assignments.map((a) =>
        a.id === id ? { ...a, status: "SUBMITTED", submittedLink: url } : a
      )
    );
    toast.success("Assignment link submitted!");
  };

  const statusBadge = (status) => {
    if (status === "PENDING") return "bg-amber-100 text-amber-700";
    if (status === "SUBMITTED") return "bg-blue-100 text-blue-700";
    return "bg-emerald-100 text-[#10B981]";
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 border-b border-slate-200 pb-3">
        {["ALL", "PENDING", "SUBMITTED", "GRADED"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition ${
              tab === t ? "bg-[#4F46E5] text-white" : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            {t.charAt(0) + t.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
            <div className="flex flex-wrap justify-between items-start gap-2">
              <div>
                <span className="px-2.5 py-0.5 bg-indigo-50 text-[#4F46E5] text-xs font-semibold rounded">
                  {item.courseName}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-1.5">{item.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Due: {item.dueDate} • Max Marks: {item.maxMarks} Marks
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${statusBadge(item.status)}`}>
                {item.status}
              </span>
            </div>

            <p className="text-sm text-slate-600">{item.instructions}</p>

            <div className="pt-3 border-t border-slate-100">
              {item.status === "PENDING" && (
                <div className="flex flex-wrap gap-3">
                  <input
                    type="url"
                    placeholder="Paste Google Drive or GitHub repository link..."
                    value={links[item.id] || ""}
                    onChange={(e) => setLinks({ ...links, [item.id]: e.target.value })}
                    className="flex-1 min-w-[240px] px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                  <button
                    onClick={() => handleSubmitLink(item.id)}
                    className="px-4 py-2 bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg"
                  >
                    Submit Link
                  </button>
                </div>
              )}

              {item.status === "SUBMITTED" && (
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={item.submittedLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-semibold text-[#4F46E5] hover:underline flex items-center gap-1"
                  >
                    View Submitted Link <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() =>
                      setAssignments(
                        assignments.map((a) => (a.id === item.id ? { ...a, status: "PENDING" } : a))
                      )
                    }
                    className="text-xs text-slate-500 hover:text-slate-800 underline"
                  >
                    Update Link
                  </button>
                </div>
              )}

              {item.status === "GRADED" && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg space-y-1">
                  <p className="text-sm font-bold text-[#10B981]">
                    Marks Awarded: {item.marksAwarded} / {item.maxMarks}
                  </p>
                  <p className="text-xs text-slate-700 italic">"{item.feedback}"</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
