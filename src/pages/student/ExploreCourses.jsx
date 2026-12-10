import { useState } from "react";
import { Search, BookOpen, Check } from "lucide-react";
import { allCourses } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function ExploreCourses() {
  const [courses, setCourses] = useState(allCourses);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const categories = ["All", "Java", "Web Dev", "Database", "Cloud"];

  const filtered = courses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || c.category === category)
  );

  const handleEnroll = (id) => {
    setCourses(courses.map((c) => (c.id === id ? { ...c, enrolled: true } : c)));
    toast.success("Successfully enrolled in course!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap gap-4 justify-between items-center">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search courses by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition ${
                category === cat
                  ? "bg-[#4F46E5] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filtered.map((course) => (
          <div key={course.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
            <img src={course.thumbnail} alt={course.title} className="w-full aspect-video object-cover" />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-[#4F46E5] text-xs font-semibold rounded-md">
                  {course.category}
                </span>
                <h3 className="font-bold text-slate-900 text-base">{course.title}</h3>
                <p className="text-xs text-slate-500">By {course.instructor}</p>
                <p className="text-xs text-slate-600 line-clamp-2">{course.description}</p>
              </div>

              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-1.5 text-xs text-slate-500">
                  <BookOpen className="w-3.5 h-3.5" /> {course.lessonsCount} Lessons
                </div>

                {course.enrolled ? (
                  <button
                    disabled
                    className="w-full py-2 bg-emerald-50 text-[#10B981] font-semibold text-xs rounded-lg flex items-center justify-center gap-1.5 cursor-default"
                  >
                    <Check className="w-4 h-4" /> Enrolled
                  </button>
                ) : (
                  <button
                    onClick={() => handleEnroll(course.id)}
                    className="w-full py-2 bg-[#4F46E5] hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition"
                  >
                    Enroll Now
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
