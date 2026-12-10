import { useState } from "react";
import { Plus, ArrowLeft, Trash2, Users, BookOpen } from "lucide-react";
import { allCourses } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function InstructorCourses() {
  const [courses, setCourses] = useState(allCourses);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [activeTab, setActiveTab] = useState("lessons");
  const [showModal, setShowModal] = useState(false);

  const [newCourse, setNewCourse] = useState({
    title: "",
    category: "Java",
    description: "",
    thumbnail: "",
  });

  const [lessonForm, setLessonForm] = useState({
    order: "",
    title: "",
    videoUrl: "",
    notesUrl: "",
  });

  const [assignmentsList, setAssignmentsList] = useState([
    {
      id: 1,
      title: "Build a Student CRUD REST API",
      maxMarks: 20,
      dueDate: "Dec 15, 2026",
    },
  ]);

  const [assignForm, setAssignForm] = useState({
    title: "",
    instructions: "",
    maxMarks: 20,
    dueDate: "",
  });

  const handleCreateCourse = (e) => {
    e.preventDefault();
    const created = {
      id: Date.now(),
      ...newCourse,
      instructor: "Prof. Deshmukh",
      lessonsCount: 0,
      enrolled: false,
      progress: 0,
      thumbnail:
        newCourse.thumbnail ||
        "https://unsplash.com",
      lessons: [],
    };
    setCourses([created, ...courses]);
    setShowModal(false);
    setNewCourse({ title: "", category: "Java", description: "", thumbnail: "" });
    toast.success("New course created!");
  };

  const handleAddLesson = (e) => {
    e.preventDefault();
    const updatedLesson = { id: Date.now(), ...lessonForm, completed: false };
    const updated = {
      ...selectedCourse,
      lessons: [...selectedCourse.lessons, updatedLesson],
    };
    setSelectedCourse(updated);
    setCourses(courses.map((c) => (c.id === updated.id ? updated : c)));
    setLessonForm({ order: "", title: "", videoUrl: "", notesUrl: "" });
    toast.success("Lesson added!");
  };

  const handleDeleteLesson = (lessonId) => {
    const updated = {
      ...selectedCourse,
      lessons: selectedCourse.lessons.filter((l) => l.id !== lessonId),
    };
    setSelectedCourse(updated);
    setCourses(courses.map((c) => (c.id === updated.id ? updated : c)));
    toast.success("Lesson removed");
  };

  const handleCreateAssignment = (e) => {
    e.preventDefault();
    setAssignmentsList([...assignmentsList, { id: Date.now(), ...assignForm }]);
    setAssignForm({ title: "", instructions: "", maxMarks: 20, dueDate: "" });
    toast.success("Assignment created!");
  };

  if (selectedCourse) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setSelectedCourse(null)}
            className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" /> Back to My Courses
          </button>
          <h2 className="text-lg font-bold text-slate-900">
            {selectedCourse.title}
          </h2>
        </div>

        <div className="flex gap-2 border-b border-slate-200 pb-3">
          <button
            onClick={() => setActiveTab("lessons")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold ${
              activeTab === "lessons"
                ? "bg-[#4F46E5] text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            Lessons (Link-Based)
          </button>
          <button
            onClick={() => setActiveTab("assignments")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold ${
              activeTab === "assignments"
                ? "bg-[#4F46E5] text-white"
                : "bg-white text-slate-600 border border-slate-200"
            }`}
          >
            Assignments
          </button>
        </div>

        {activeTab === "lessons" ? (
          <div className="space-y-6">
            <form
              onSubmit={handleAddLesson}
              className="bg-white p-5 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
            >
              <input
                type="number"
                required
                placeholder="Order #"
                value={lessonForm.order}
                onChange={(e) =>
                  setLessonForm({ ...lessonForm, order: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="text"
                required
                placeholder="Lesson Title"
                value={lessonForm.title}
                onChange={(e) =>
                  setLessonForm({ ...lessonForm, title: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="url"
                required
                placeholder="YouTube Embed URL"
                value={lessonForm.videoUrl}
                onChange={(e) =>
                  setLessonForm({ ...lessonForm, videoUrl: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="url"
                required
                placeholder="Google Drive Notes URL"
                value={lessonForm.notesUrl}
                onChange={(e) =>
                  setLessonForm({ ...lessonForm, notesUrl: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <button
                type="submit"
                className="py-2 bg-[#4F46E5] text-white rounded-lg text-xs font-semibold hover:bg-indigo-700"
              >
                + Add Lesson
              </button>
            </form>

            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
              {selectedCourse.lessons.map((l) => (
                <div
                  key={l.id}
                  className="p-4 flex justify-between items-center text-sm"
                >
                  <div>
                    <span className="font-bold text-slate-800">
                      {l.order}. {l.title}
                    </span>
                    <p className="text-xs text-slate-400">{l.videoUrl}</p>
                  </div>
                  <button
                    onClick={() => handleDeleteLesson(l.id)}
                    className="text-red-500 hover:text-red-700 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <form
              onSubmit={handleCreateAssignment}
              className="bg-white p-5 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
            >
              <input
                type="text"
                required
                placeholder="Assignment Title"
                value={assignForm.title}
                onChange={(e) =>
                  setAssignForm({ ...assignForm, title: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="text"
                required
                placeholder="Instructions"
                value={assignForm.instructions}
                onChange={(e) =>
                  setAssignForm({ ...assignForm, instructions: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="number"
                required
                placeholder="Max Marks"
                value={assignForm.maxMarks}
                onChange={(e) =>
                  setAssignForm({ ...assignForm, maxMarks: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <input
                type="date"
                required
                value={assignForm.dueDate}
                onChange={(e) =>
                  setAssignForm({ ...assignForm, dueDate: e.target.value })
                }
                className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
              />
              <button
                type="submit"
                className="py-2 bg-[#4F46E5] text-white rounded-lg text-xs font-semibold hover:bg-indigo-700"
              >
                + Create Assignment
              </button>
            </form>

            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100">
              {assignmentsList.map((a) => (
                <div
                  key={a.id}
                  className="p-4 flex justify-between items-center text-sm"
                >
                  <div>
                    <p className="font-bold text-slate-800">{a.title}</p>
                    <p className="text-xs text-slate-500">
                      Due: {a.dueDate} • Max Marks: {a.maxMarks}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-900">Managed Courses</h2>
        <button
          onClick={() => setShowModal(true)}
          className="px-4 py-2 bg-[#4F46E5] hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg flex items-center gap-1.5"
        >
          <Plus className="w-4 h-4" /> Create New Course
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.id}
            className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col"
          >
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full aspect-video object-cover"
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <h3 className="font-bold text-slate-900">{course.title}</h3>
                <div className="flex gap-4 text-xs text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5" /> 48 Students
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5" />{" "}
                    {course.lessons.length || course.lessonsCount} Lessons
                  </span>
                </div>
              </div>
              <button
                onClick={() => setSelectedCourse(course)}
                className="w-full py-2 bg-indigo-50 text-[#4F46E5] hover:bg-indigo-100 font-semibold text-xs rounded-lg transition"
              >
                Manage Lessons & Assignments
              </button>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <form
            onSubmit={handleCreateCourse}
            className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4"
          >
            <h3 className="text-lg font-bold text-slate-900">
              Create New Course
            </h3>
            <input
              type="text"
              required
              placeholder="Course Title"
              value={newCourse.title}
              onChange={(e) =>
                setNewCourse({ ...newCourse, title: e.target.value })
              }
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <select
              value={newCourse.category}
              onChange={(e) =>
                setNewCourse({ ...newCourse, category: e.target.value })
              }
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
            >
              <option value="Java">Java</option>
              <option value="Web Dev">Web Dev</option>
              <option value="Database">Database</option>
              <option value="Cloud">Cloud</option>
            </select>
            <textarea
              required
              placeholder="Course Description"
              value={newCourse.description}
              onChange={(e) =>
                setNewCourse({ ...newCourse, description: e.target.value })
              }
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <input
              type="url"
              placeholder="Thumbnail Image URL (optional)"
              value={newCourse.thumbnail}
              onChange={(e) =>
                setNewCourse({ ...newCourse, thumbnail: e.target.value })
              }
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-xs text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-[#4F46E5] text-white text-xs font-semibold rounded-lg"
              >
                Create Course
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
