export const studentDashboardData = {
  enrolledCourses: 3,
  overallProgress: 68,
  pendingAssignments: 2,
  streakDays: 5,
  weeklyActivity: [
    { day: "Mon", minutes: 45 },
    { day: "Tue", minutes: 70 },
    { day: "Wed", minutes: 30 },
    { day: "Thu", minutes: 90 },
    { day: "Fri", minutes: 60 },
    { day: "Sat", minutes: 110 },
    { day: "Sun", minutes: 85 },
  ],
};

export const allCourses = [
  {
    id: 1,
    title: "Java Full Stack with Spring Boot",
    category: "Java",
    instructor: "Prof. Sharma",
    description: "Build enterprise REST APIs with Spring Boot, Hibernate, and MySQL from scratch.",
    lessonsCount: 12,
    enrolled: true,
    progress: 60,
    thumbnail: "https://unsplash.com",
    lessons: [
      { id: 101, order: 1, title: "Intro to Spring Boot", videoUrl: "https://youtube.com", notesUrl: "https://google.com", completed: true },
      { id: 102, order: 2, title: "Building REST APIs", videoUrl: "https://youtube.com", notesUrl: "https://google.com", completed: true },
      { id: 103, order: 3, title: "Spring Data JPA & MySQL", videoUrl: "https://youtube.com", notesUrl: "https://google.com", completed: false },
    ],
  },
  {
    id: 2,
    title: "React & Tailwind SaaS UI",
    category: "Web Dev",
    instructor: "Prof. Deshmukh",
    description: "Master modern frontend dashboards using React hooks, Recharts, and Tailwind CSS.",
    lessonsCount: 10,
    enrolled: true,
    progress: 80,
    thumbnail: "https://unsplash.com",
    lessons: [
      { id: 201, order: 1, title: "React Component Architecture", videoUrl: "https://youtube.com", notesUrl: "https://google.com", completed: true },
      { id: 202, order: 2, title: "State & Effects Deep Dive", videoUrl: "https://youtube.com", notesUrl: "https://google.com", completed: false },
    ],
  },
  {
    id: 3,
    title: "Database Design & SQL Optimization",
    category: "Database",
    instructor: "Prof. Kulkarni",
    description: "Learn normalization, indexing, complex joins, and query performance tuning.",
    lessonsCount: 8,
    enrolled: false,
    progress: 0,
    thumbnail: "https://unsplash.com",
    lessons: [],
  },
  {
    id: 4,
    title: "AWS Cloud Practitioner Essentials",
    category: "Cloud",
    instructor: "Prof. Joshi",
    description: "Deploy scalable apps on EC2, S3, RDS, and understand IAM security.",
    lessonsCount: 14,
    enrolled: false,
    progress: 0,
    thumbnail: "https://unsplash.com",
    lessons: [],
  },
];

export const initialAssignments = [
  {
    id: 1,
    courseId: 1,
    courseName: "Java Full Stack with Spring Boot",
    title: "Build a Student CRUD REST API",
    dueDate: "Dec 15, 2026",
    maxMarks: 20,
    instructions: "Create GET, POST, PUT, DELETE endpoints using Spring Boot and push to GitHub.",
    status: "PENDING",
    submittedLink: "",
    marksAwarded: null,
    feedback: "",
  },
  {
    id: 2,
    courseId: 2,
    courseName: "React & Tailwind SaaS UI",
    title: "Responsive Analytics Dashboard",
    dueDate: "Dec 12, 2026",
    maxMarks: 20,
    instructions: "Build a 4-card KPI layout with a Recharts bar graph.",
    status: "SUBMITTED",
    submittedLink: "https://github.com",
    marksAwarded: null,
    feedback: "",
  },
  {
    id: 3,
    courseId: 1,
    courseName: "Java Full Stack with Spring Boot",
    title: "Database ER Diagram & Schema",
    dueDate: "Dec 05, 2026",
    maxMarks: 20,
    instructions: "Upload your normalized SQL schema script to Google Drive.",
    status: "GRADED",
    submittedLink: "https://google.com",
    marksAwarded: 18,
    feedback: "Clean normalization and proper foreign key constraints!",
  },
];

export const studentReportsList = [
  { id: 1, course: "Java Full Stack with Spring Boot", lessons: "8 / 12", graded: "1 / 2", avgScore: "90%", status: "On Track" },
  { id: 2, course: "React & Tailwind SaaS UI", lessons: "8 / 10", graded: "2 / 2", avgScore: "85%", status: "On Track" },
  { id: 3, course: "Git & DevOps Fundamentals", lessons: "6 / 6", graded: "2 / 2", avgScore: "95%", status: "Completed" },
];

export const instructorActivityFeed = [
  { id: 1, text: "Aarav Sharma completed Lesson 2 in Java Full Stack", time: "12 mins ago" },
  { id: 2, text: "Priya Patel submitted Responsive Analytics Dashboard", time: "45 mins ago" },
  { id: 3, text: "Rohan Verma enrolled in React & Tailwind SaaS UI", time: "2 hours ago" },
  { id: 4, text: "Sneha Kulkarni completed Lesson 1 in Java Full Stack", time: "4 hours ago" },
];

export const instructorSubmissions = [
  { id: 101, studentName: "Priya Patel", course: "React & Tailwind SaaS UI", assignment: "Responsive Analytics Dashboard", submittedDate: "Dec 10, 2026", link: "https://github.com", maxMarks: 20, status: "PENDING", marks: "", feedback: "" },
  { id: 102, studentName: "Rohan Verma", course: "Java Full Stack with Spring Boot", assignment: "Build a Student CRUD REST API", submittedDate: "Dec 10, 2026", link: "https://github.com", maxMarks: 20, status: "PENDING", marks: "", feedback: "" },
  { id: 103, studentName: "Aarav Sharma", course: "Java Full Stack with Spring Boot", assignment: "Database ER Diagram & Schema", submittedDate: "Dec 05, 2026", link: "https://google.com", maxMarks: 20, status: "GRADED", marks: 18, feedback: "Great work!" },
];

export const courseEnrollmentChart = [
  { course: "Java Full Stack", enrolled: 64, completed: 42 },
  { course: "React SaaS UI", enrolled: 52, completed: 39 },
  { course: "Database SQL", enrolled: 40, completed: 28 },
];

export const scoreDistributionChart = [
  { name: "A (80-100%)", value: 45, color: "#10B981" },
  { name: "B (60-79%)", value: 30, color: "#4F46E5" },
  { name: "C (40-59%)", value: 15, color: "#F59E0B" },
  { name: "Needs Attention (<40%)", value: 10, color: "#EF4444" },
];

export const enrolledStudentsPerformance = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", course: "Java Full Stack", progress: 85, avgScore: 90 },
  { id: 2, name: "Priya Patel", email: "priya@example.com", course: "React SaaS UI", progress: 72, avgScore: 78 },
  { id: 3, name: "Sneha Kulkarni", email: "sneha@example.com", course: "Java Full Stack", progress: 30, avgScore: 42 },
  { id: 4, name: "Kabir Singh", email: "kabir@example.com", course: "Database SQL", progress: 25, avgScore: 38 },
];

// --- ADMIN PORTAL DATA ---
export const adminStats = {
  totalUsers: 164,
  activeCourses: 12,
  platformCompletion: 74,
  pendingApprovals: 2,
};

export const userGrowthChart = [
  { month: "Jul", students: 40, instructors: 3 },
  { month: "Aug", students: 65, instructors: 5 },
  { month: "Sep", students: 92, instructors: 6 },
  { month: "Oct", students: 118, instructors: 7 },
  { month: "Nov", students: 140, instructors: 8 },
  { month: "Dec", students: 156, instructors: 8 },
];

export const initialPlatformUsers = [
  { id: 1, name: "Aarav Sharma", email: "aarav@example.com", role: "STUDENT", joined: "Oct 12, 2026", status: "ACTIVE" },
  { id: 2, name: "Prof. Deshmukh", email: "prof@example.com", role: "INSTRUCTOR", joined: "Sep 05, 2026", status: "ACTIVE" },
  { id: 3, name: "Prof. Meera Joshi", email: "meera.prof@example.com", role: "INSTRUCTOR", joined: "Dec 09, 2026", status: "PENDING" },
  { id: 4, name: "Priya Patel", email: "priya@example.com", role: "STUDENT", joined: "Nov 01, 2026", status: "ACTIVE" },
  { id: 5, name: "Prof. Vikram Rao", email: "vikram.prof@example.com", role: "INSTRUCTOR", joined: "Dec 10, 2026", status: "PENDING" },
  { id: 6, name: "Rohan Verma", email: "rohan@example.com", role: "STUDENT", joined: "Nov 15, 2026", status: "SUSPENDED" },
];

export const adminCourseModerationList = [
  { id: 1, title: "Java Full Stack with Spring Boot", instructor: "Prof. Sharma", category: "Java", students: 64, status: "PUBLISHED" },
  { id: 2, title: "React & Tailwind SaaS UI", instructor: "Prof. Deshmukh", category: "Web Dev", students: 52, status: "PUBLISHED" },
  { id: 3, title: "Microservices with Docker & Kubernetes", instructor: "Prof. Meera Joshi", category: "Cloud", students: 0, status: "PENDING_REVIEW" },
  { id: 4, title: "Advanced Python for Data Science", instructor: "Prof. Vikram Rao", category: "Data Science", students: 0, status: "PENDING_REVIEW" },
];

export const categoryPopularityChart = [
  { category: "Java", enrollments: 120 },
  { category: "Web Dev", enrollments: 145 },
  { category: "Database", enrollments: 85 },
  { category: "Cloud", enrollments: 95 },
  { category: "Data Science", enrollments: 70 },
];

