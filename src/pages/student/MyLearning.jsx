import { useState } from "react";
import { CheckCircle2, Circle, ExternalLink } from "lucide-react";
import { allCourses } from "../../data/learnTrackData";
import toast from "react-hot-toast";

export default function MyLearning() {
  const enrolledCourses = allCourses.filter((c) => c.enrolled);
  const [selectedCourseId, setSelectedCourseId] = useState(enrolledCourses[0]?.id || 1);
  const [courseList, setCourseList] = useState(enrolledCourses);

  const currentCourse = courseList.find((c) => c.id === selectedCourseId) || courseList[0];
  const [activeLessonId, setActiveLessonId] = useState(currentCourse?.lessons[0]?.id);

  const activeLesson =
    currentCourse?.lessons.find((l) => l.id === activeLessonId) || currentCourse?.lessons[0];

  const handleMarkComplete = () => {
    setCourseList(
      courseList.map((course) => {
        if (course.id !== currentCourse.id) return course;
        const updatedLessons = course.lessons.map((l) =>
          l.id === activeLesson.id ? { ...l, completed: true } : l
        );
        const completedCount = updatedLessons.filter((l) => l.completed).length;
        const newProgress = Math.round((completedCount / updatedLessons.length) * 100);
        return { ...course, lessons: updatedLessons, progress: newProgress };
      })
    );
    toast.success("Lesson marked complete & logged!");
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-4 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {courseList.map((c) => (
            <button
              key={c.id}
              onClick={() => {
                setSelectedCourseId(c.id);
                setActiveLessonId(c.lessons[0]?.id);
              }}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
                c.id === currentCourse.id
                  ? "bg-[#4F46E5] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-64">
          <div className="flex justify-between text-xs font-semibold mb-1">
            <span className="text-slate-600">Course Completion</span>
            <span className="text-[#10B981]">{currentCourse.progress}% Completed</span>
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full">
            <div className="bg-[#10B981] h-2 rounded-full transition-all" style={{ width: `${currentCourse.progress}%` }} />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 p-4 space-y-2 h-fit">
          <h3 className="text-sm font-bold text-slate-900 px-2 pb-2 border-b border-slate-100">
            Course Syllabus
          </h3>
          {currentCourse.lessons.map((lesson) => {
            const isActive = lesson.id === activeLesson?.id;
            return (
              <button
                key={lesson.id}
                onClick={() => setActiveLessonId(lesson.id)}
                className={`w-full text-left p-3 rounded-lg flex items-center gap-3 text-xs transition ${
                  isActive
                    ? "bg-indigo-50 text-[#4F46E5] font-semibold"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {lesson.completed ? (
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                )}
                <span>
                  {lesson.order}. {lesson.title}
                </span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          {activeLesson ? (
            <>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-slate-900">
                <iframe
                  className="w-full h-full"
                  src={activeLesson.videoUrl}
                  title={activeLesson.title}
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <h2 className="text-lg font-bold text-slate-900">
                  {activeLesson.order}. {activeLesson.title}
                </h2>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={activeLesson.notesUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                  >
                    Open Lecture Notes (Google Drive) <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    onClick={handleMarkComplete}
                    className="px-4 py-2 bg-[#10B981] hover:bg-emerald-600 text-white rounded-lg text-xs font-semibold transition"
                  >
                    {activeLesson.completed ? "Completed ✓" : "Mark Lesson Complete"}
                  </button>
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-slate-500">No lessons added to this course yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}
