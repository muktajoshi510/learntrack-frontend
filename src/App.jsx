import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import AppShell from "./components/AppShell";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Profile from "./pages/Profile";

// Student Pages
import StudentDashboard from "./pages/student/StudentDashboard";
import ExploreCourses from "./pages/student/ExploreCourses";
import MyLearning from "./pages/student/MyLearning";
import Assignments from "./pages/student/Assignments";
import MyReports from "./pages/student/MyReports";

// Instructor Pages
import InstructorDashboard from "./pages/instructor/InstructorDashboard";
import InstructorCourses from "./pages/instructor/InstructorCourses";
import Grading from "./pages/instructor/Grading";
import Analytics from "./pages/instructor/Analytics";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageUsers from "./pages/admin/ManageUsers";
import ManageCourses from "./pages/admin/ManageCourses";
import AdminAnalytics from "./pages/admin/AdminAnalytics";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Student Routes */}
        <Route path="/student" element={<AppShell role="STUDENT" userName="Aarav Sharma" />}>
          <Route path="dashboard" element={<StudentDashboard />} />
          <Route path="explore" element={<ExploreCourses />} />
          <Route path="learning" element={<MyLearning />} />
          <Route path="assignments" element={<Assignments />} />
          <Route path="reports" element={<MyReports />} />
          <Route path="profile" element={<Profile role="STUDENT" defaultName="Aarav Sharma" email="aarav@example.com" />} />
        </Route>

        {/* Instructor Routes */}
        <Route path="/instructor" element={<AppShell role="INSTRUCTOR" userName="Prof. Deshmukh" />}>
          <Route path="dashboard" element={<InstructorDashboard />} />
          <Route path="courses" element={<InstructorCourses />} />
          <Route path="grading" element={<Grading />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="profile" element={<Profile role="INSTRUCTOR" defaultName="Prof. Deshmukh" email="prof@example.com" />} />
        </Route>

        {/* Admin Routes */}
        <Route path="/admin" element={<AppShell role="ADMIN" userName="System Admin" />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<ManageUsers />} />
          <Route path="courses" element={<ManageCourses />} />
          <Route path="analytics" element={<AdminAnalytics />} />
          <Route path="profile" element={<Profile role="ADMIN" defaultName="System Admin" email="admin@example.com" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
