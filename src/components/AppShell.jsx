import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  GraduationCap, LayoutDashboard, Compass, PlaySquare, FileText,
  FileBarChart, User, BookOpen, CheckSquare, BarChart3, LogOut, Users, ShieldCheck
} from "lucide-react";

export default function AppShell({ role = "STUDENT", userName = "Aarav Sharma" }) {
  const location = useLocation();
  const navigate = useNavigate();

  const studentLinks = [
    { name: "Dashboard", path: "/student/dashboard", icon: LayoutDashboard },
    { name: "Explore Courses", path: "/student/explore", icon: Compass },
    { name: "My Learning", path: "/student/learning", icon: PlaySquare },
    { name: "Assignments", path: "/student/assignments", icon: FileText },
    { name: "My Reports", path: "/student/reports", icon: FileBarChart },
    { name: "Profile", path: "/student/profile", icon: User },
  ];

  const instructorLinks = [
    { name: "Dashboard", path: "/instructor/dashboard", icon: LayoutDashboard },
    { name: "My Courses", path: "/instructor/courses", icon: BookOpen },
    { name: "Grading", path: "/instructor/grading", icon: CheckSquare },
    { name: "Analytics", path: "/instructor/analytics", icon: BarChart3 },
    { name: "Profile", path: "/instructor/profile", icon: User },
  ];

  const adminLinks = [
    { name: "Dashboard", path: "/admin/dashboard", icon: LayoutDashboard },
    { name: "Manage Users", path: "/admin/users", icon: Users },
    { name: "Manage Courses", path: "/admin/courses", icon: ShieldCheck },
    { name: "Platform Analytics", path: "/admin/analytics", icon: BarChart3 },
    { name: "Profile", path: "/admin/profile", icon: User },
  ];

  const links =
    role === "ADMIN" ? adminLinks : role === "INSTRUCTOR" ? instructorLinks : studentLinks;

  const currentTitle = links.find((l) => location.pathname.startsWith(l.path))?.name || "LearnTrack";

  const roleBadgeStyle = () => {
    if (role === "ADMIN") return "bg-rose-100 text-rose-700";
    if (role === "INSTRUCTOR") return "bg-purple-100 text-purple-700";
    return "bg-blue-100 text-blue-700";
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-slate-800">
      <aside className="w-60 fixed inset-y-0 left-0 bg-white border-r border-[#E2E8F0] flex flex-col z-20">
        <div className="h-16 px-6 flex items-center gap-2.5 border-b border-[#E2E8F0]">
          <GraduationCap className="w-7 h-7 text-[#4F46E5]" />
          <span className="text-xl font-bold tracking-tight text-slate-900">LearnTrack</span>
        </div>

        <nav className="flex-1 py-4 space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-6 py-3 text-sm transition-colors ${
                    isActive
                      ? "bg-indigo-50 text-[#4F46E5] font-semibold border-r-4 border-[#4F46E5]"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="flex-1 pl-60 flex flex-col">
        <header className="h-16 sticky top-0 bg-white/95 backdrop-blur border-b border-[#E2E8F0] px-8 flex items-center justify-between z-10">
          <h1 className="text-lg font-semibold text-slate-800">{currentTitle}</h1>

          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-700">{userName}</span>
            <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full ${roleBadgeStyle()}`}>
              {role}
            </span>
            <button
              onClick={() => navigate("/login")}
              className="flex items-center gap-1.5 text-sm text-slate-500 hover:text-red-600 transition"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          </div>
        </header>

        <main className="flex-1 p-8">
          <div className="max-w-[1280px] mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
