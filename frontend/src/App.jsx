import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import "./styles/base.css";   
import StudentResume from "./pages/StudentResume";
import StudentReport from "./pages/StudentReport";
import AdminResume from "./pages/AdminResume";
import AdminReport from "./pages/AdminReport";
import Attendance from "./pages/Attendance";
import Ranking from "./pages/Ranking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminStudentDetails from "./pages/AdminStudentDetails";
import AdminAttendance from "./pages/AdminAttendance";
import AdminPerformance from "./pages/AdminPerformance";
import AdminExperience from "./pages/AdminExperience";
import AdminRanking from "./pages/AdminRanking";
import AddSkill from "./pages/AddSkill";
import EditSkill from "./pages/EditSkill";
import SavedSkills from "./pages/SavedSkills";
import AddProject from "./pages/AddProject";
import SavedProjects from "./pages/SavedProjects";
import AddInternship from "./pages/AddInternship";
import SavedInternships from "./pages/SavedInternships";
import AddCertification from "./pages/AddCertification";
import SavedCertifications from "./pages/SavedCertifications";
import StudentExperience from "./pages/StudentExperience";
import StudentPerformance from "./pages/StudentPerformance";

function App() {

  // ✅ Initialize from localStorage
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("user")
  );

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <BrowserRouter>

      <Routes>

        {/* ROOT ROUTE */}
        <Route
          path="/"
          element={
            isLoggedIn && user ? (
              user.role === "admin" ? (
                <Navigate to="/admin" />
              ) : (
                <Navigate to="/dashboard" />
              )
            ) : (
              <Login setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />

        {/* REGISTER */}
        <Route path="/register" element={<Register />} />
        

        {/* ================= STUDENT ROUTES ================= */}

        <Route
          path="/dashboard"
          element={isLoggedIn && user ? <Dashboard setIsLoggedIn={setIsLoggedIn}/> : <Navigate to="/" />}
        />

        <Route
          path="/attendance"
          element={isLoggedIn && user ? <Attendance /> : <Navigate to="/" />}
        />

        <Route
          path="/ranking"
          element={isLoggedIn && user ? <Ranking /> : <Navigate to="/" />}
        />

        <Route
          path="/my-performance"
          element={isLoggedIn && user ? <StudentPerformance /> : <Navigate to="/" />}
        />

        {/* SKILLS */}
        <Route
          path="/add-skill"
          element={isLoggedIn && user ? <AddSkill /> : <Navigate to="/" />}
        />

        <Route
          path="/edit-skill/:skillId"
          element={isLoggedIn && user ? <EditSkill /> : <Navigate to="/" />}
        />

        <Route
          path="/saved-skills"
          element={isLoggedIn && user ? <SavedSkills /> : <Navigate to="/" />}
        />

        {/* PROJECTS */}
        <Route
          path="/add-project"
          element={isLoggedIn && user ? <AddProject /> : <Navigate to="/" />}
        />

        <Route
          path="/saved-projects"
          element={isLoggedIn && user ? <SavedProjects /> : <Navigate to="/" />}
        />

        {/* INTERNSHIPS */}
        <Route
          path="/add-internship"
          element={isLoggedIn && user ? <AddInternship /> : <Navigate to="/" />}
        />

        <Route
          path="/saved-internships"
          element={isLoggedIn && user ? <SavedInternships /> : <Navigate to="/" />}
        />

        {/* CERTIFICATIONS */}
        <Route
          path="/add-certification"
          element={isLoggedIn && user ? <AddCertification /> : <Navigate to="/" />}
        />

        <Route
          path="/saved-certifications"
          element={isLoggedIn && user ? <SavedCertifications /> : <Navigate to="/" />}
        />
        <Route
          path="/resume"
          element={isLoggedIn && user ? <StudentResume /> : <Navigate to="/" />}
        />

        <Route
          path="/report"
          element={isLoggedIn && user ? <StudentReport /> : <Navigate to="/" />}
        />
        <Route path="/experience" element={isLoggedIn && user ? <StudentExperience /> : <Navigate to="/" />}
         />
        {/* ================= ADMIN ROUTES ================= */}

        <Route
          path="/admin"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminDashboard setIsLoggedIn={setIsLoggedIn} />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/student/:id"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminStudentDetails />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/attendance"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminAttendance />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/performance"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminPerformance />
              : <Navigate to="/" />
          }
        />
        <Route path="/admin/experience" element={<AdminExperience />} />
        
        <Route
          path="/admin/ranking"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminRanking />
              : <Navigate to="/" />
          }
        />
        <Route
          path="/admin/resume"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminResume />
              : <Navigate to="/" />
          }
        />

        <Route
          path="/admin/report"
          element={
            isLoggedIn && user?.role === "admin"
              ? <AdminReport />
              : <Navigate to="/" />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;