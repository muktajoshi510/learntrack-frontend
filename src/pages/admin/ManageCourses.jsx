import { useState } from "react";
import { Check, EyeOff, Plus, X } from "lucide-react";
import { adminCourseModerationList } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function ManageCourses() {
  const [courses, setCourses] = useState(adminCourseModerationList);
  const [categories, setCategories] = useState(["Java", "Web Dev", "Database", "Cloud", "Data Science"]);
  const [newCat, setNewCat] = useState("");

  const togglePublish = (id) => {
    setCourses(
      courses.map((c) => {
        if (c.id !== id) return c;
        const next = c.status === "PUBLISHED" ? "UNPUBLISHED" : "PUBLISHED";
        toast.success(`Course marked as ${next}`);
        return { ...c, status: next };
      })
    );
  };

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (!newCat.trim()) return;
    setCategories([...categories, newCat.trim()]);
    setNewCat("");
    toast.success("Category added!");
  };

  return (
    <div className="space-y-6">
      {/* Category Manager Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 space-y-4">
        <h3 className="text-base font-bold text-slate-900">Platform Course Categories</h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-3 py-1.5 bg-indigo-50 text-[#4F46E5] text-xs font-semibold rounded-full inline-flex items-center gap-1.5"
            >
              {cat}
              <button
                onClick={() => setCategories(categories.filter((c) => c !== cat))}
                className="hover:text-red-600"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>

        <form onSubmit={handleAddCategory} className="flex gap-2 max-w-sm">
          <input
            type="text"
            placeholder="New category name..."
            value={newCat}
            onChange={(e) => setNewCat(e.target.value)}
            className="flex-1 px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-[#4F46E5] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" /> Add
          </button>
        </form>
      </div>

      {/* Course Moderation Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-5 border-b border-slate-200">
          <h3 className="text-base font-bold text-slate-900">Course Catalog & Approval Queue</h3>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
            <tr>
              <th className="p-4">Course Title</th>
              <th className="p-4">Instructor</th>
              <th className="p-4">Category</th>
              <th className="p-4">Enrolled</th>
              <th className="p-4">Status</th>
              <th className="p-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {courses.map((c) => (
              <tr key={c.id}>
                <td className="p-4 font-semibold text-slate-800">{c.title}</td>
                <td className="p-4 text-slate-600">{c.instructor}</td>
                <td className="p-4">
                  <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 text-xs font-medium rounded">
                    {c.category}
                  </span>
                </td>
                <td className="p-4 font-medium">{c.students}</td>
                <td className="p-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      c.status === "PUBLISHED"
                        ? "bg-emerald-100 text-[#10B981]"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
                <td className="p-4">
                  <button
                    onClick={() => togglePublish(c.id)}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg inline-flex items-center gap-1.5 ${
                      c.status === "PUBLISHED"
                        ? "border border-slate-300 text-slate-700 hover:bg-slate-50"
                        : "bg-[#10B981] text-white hover:bg-emerald-600"
                    }`}
                  >
                    {c.status === "PUBLISHED" ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Unpublish
                      </>
                    ) : (
                      <>
                        <Check className="w-3.5 h-3.5" /> Approve & Publish
                      </>
                    )}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
