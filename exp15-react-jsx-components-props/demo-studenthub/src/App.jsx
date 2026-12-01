import React, { useState } from "react";
import "./App.css";

const studentsData = [
  {
    id: 1,
    name: "Ananya Sharma",
    course: "MCA",
    semester: 4,
    email: "ananya@example.com",
    skills: ["React", "Python"],
    color: "purple",
  },
  {
    id: 2,
    name: "Rahul Das",
    course: "MCA",
    semester: 4,
    email: "rahul@example.com",
    skills: ["Node.js", "MongoDB"],
    color: "blue",
  },
  {
    id: 3,
    name: "Meera Nair",
    course: "MCA",
    semester: 3,
    email: "meera@example.com",
    skills: ["JavaScript", "CSS"],
    color: "pink",
  },
  {
    id: 4,
    name: "Arjun Rao",
    course: "BCA",
    semester: 6,
    email: "arjun@example.com",
    skills: ["Python", "AI"],
    color: "orange",
  },
  {
    id: 5,
    name: "Sara Khan",
    course: "MCA",
    semester: 2,
    email: "sara@example.com",
    skills: ["HTML", "React"],
    color: "green",
  },
  {
    id: 6,
    name: "Vikram Patel",
    course: "BCA",
    semester: 4,
    email: "vikram@example.com",
    skills: ["Java", "SQL"],
    color: "blue",
  },
];

function StudentCard({ student, onViewProfile }) {
  const initials = student.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <article className="student-card">
      <div className="card-top">
        <div className={`avatar ${student.color}`}>
          {initials}
        </div>
        <span className="status">
          <span className="status-dot"></span>
          Active
        </span>
      </div>

      <h3>{student.name}</h3>
      <p className="student-email">{student.email}</p>

      <div className="student-details">
        <div>
          <span>Course</span>
          <strong>{student.course}</strong>
        </div>
        <div>
          <span>Semester</span>
          <strong>{student.semester}</strong>
        </div>
      </div>

      <div className="skills">
        {student.skills.map((skill) => (
          <span className="skill-tag" key={skill}>
            {skill}
          </span>
        ))}
      </div>

      <button
        className="profile-btn"
        onClick={() => onViewProfile(student)}
      >
        View Profile <span>→</span>
      </button>
    </article>
  );
}

function StatCard({ label, value, icon, description }) {
  return (
    <div className="stat-card">
      <div className="stat-heading">
        <span>{label}</span>
        <span className="stat-icon">{icon}</span>
      </div>
      <h2>{value}</h2>
      <p>{description}</p>
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState(studentsData);
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");
  const [semesterFilter, setSemesterFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesCourse =
      courseFilter === "All" ||
      student.course === courseFilter;

    const matchesSemester =
      semesterFilter === "All" ||
      student.semester === Number(semesterFilter);

    return matchesSearch && matchesCourse && matchesSemester;
  });

  function addDemoStudent() {
    const newStudent = {
      id: Date.now(),
      name: "New Student",
      course: "MCA",
      semester: 1,
      email: "newstudent@example.com",
      skills: ["React", "HTML"],
      color: "green",
    };

    setStudents((previous) => [...previous, newStudent]);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-logo">SD</div>
          <div>
            <h2>StudentHub</h2>
            <span>Academic Portal</span>
          </div>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <div className="nav-item active">
          <span>▦</span> Student Directory
        </div>
        <div className="nav-item">
          <span>◷</span> Academic Records
        </div>
        <div className="nav-item">
          <span>⚙</span> Settings
        </div>

        <div className="sidebar-footer">
          <div className="mini-avatar">FA</div>
          <div>
            <strong>Faculty Admin</strong>
            <span>Administrator</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / Students</p>
            <h1>Student Directory</h1>
          </div>
          <div className="topbar-right">
            <span className="academic-badge">
              Academic Year 2026–27
            </span>
            <div className="profile-avatar">FA</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="eyebrow">STUDENT MANAGEMENT</span>
            <h2>Welcome to StudentHub 👋</h2>
            <p>
              Manage student information, explore academic details,
              and discover student skills in one place.
            </p>
          </div>
          <div className="banner-graphic">🎓</div>
        </section>

        <section className="stats-grid">
          <StatCard
            label="Total Students"
            value={students.length}
            icon="👥"
            description="Students in the directory"
          />
          <StatCard
            label="MCA Students"
            value={students.filter((s) => s.course === "MCA").length}
            icon="💻"
            description="Master of Computer Applications"
          />
          <StatCard
            label="BCA Students"
            value={students.filter((s) => s.course === "BCA").length}
            icon="📚"
            description="Bachelor of Computer Applications"
          />
          <StatCard
            label="Skills Listed"
            value={new Set(students.flatMap((s) => s.skills)).size}
            icon="🚀"
            description="Unique technical skills"
          />
        </section>

        <section className="directory-section">
          <div className="section-heading">
            <div>
              <h2>All Students</h2>
              <p>Search, filter, and explore student profiles.</p>
            </div>
            <button className="add-btn" onClick={addDemoStudent}>
              + Add Demo Student
            </button>
          </div>

          <div className="filters">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>

            <select
              value={courseFilter}
              onChange={(event) => setCourseFilter(event.target.value)}
            >
              <option value="All">All Courses</option>
              <option value="MCA">MCA</option>
              <option value="BCA">BCA</option>
            </select>

            <select
              value={semesterFilter}
              onChange={(event) => setSemesterFilter(event.target.value)}
            >
              <option value="All">All Semesters</option>
              {[1, 2, 3, 4, 5, 6].map((semester) => (
                <option key={semester} value={semester}>
                  Semester {semester}
                </option>
              ))}
            </select>
          </div>

          <p className="results-count">
            Showing <strong>{filteredStudents.length}</strong> of{" "}
            <strong>{students.length}</strong> students
          </p>

          <div className="student-grid">
            {filteredStudents.map((student) => (
              <StudentCard
                key={student.id}
                student={student}
                onViewProfile={setSelectedStudent}
              />
            ))}
          </div>

          {filteredStudents.length === 0 && (
            <div className="empty-state">
              <span>🔎</span>
              <h3>No students found</h3>
              <p>Try changing your search or filter options.</p>
              <button
                className="profile-btn"
                onClick={() => {
                  setSearch("");
                  setCourseFilter("All");
                  setSemesterFilter("All");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>

        <footer className="footer">
          <span>StudentHub · React Learning Demo</span>
          <span>Built with JSX, Components & Props</span>
        </footer>
      </main>

      {selectedStudent && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="profile-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedStudent(null)}
            >
              ×
            </button>

            <div className={`avatar large ${selectedStudent.color}`}>
              {selectedStudent.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>

            <h2>{selectedStudent.name}</h2>
            <p className="student-email">{selectedStudent.email}</p>

            <div className="modal-details">
              <p>
                <strong>Course:</strong> {selectedStudent.course}
              </p>
              <p>
                <strong>Semester:</strong> {selectedStudent.semester}
              </p>
              <p>
                <strong>Status:</strong> Active
              </p>
              <p>
                <strong>Technical Skills:</strong>{" "}
                {selectedStudent.skills.join(", ")}
              </p>
            </div>

            <button
              className="add-btn full-btn"
              onClick={() => setSelectedStudent(null)}
            >
              Close Profile
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
