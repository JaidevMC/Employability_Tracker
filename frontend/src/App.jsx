import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AddSkill from "./pages/AddSkill";
import EditSkill from "./pages/EditSkill";
import SavedSkills from "./pages/SavedSkills";
import AddProject from "./pages/AddProject";
import SavedProjects from "./pages/SavedProjects";
import AddInternship from "./pages/AddInternship";
import SavedInternships from "./pages/SavedInternships";
import AddCertification from "./pages/AddCertification";
import SavedCertifications from "./pages/SavedCertifications";
import ViewScore from "./pages/ViewScore";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("user")
  );

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <BrowserRouter>
      {isLoggedIn && <Navbar />}

      <Routes>

        {/* Root */}
        <Route
          path="/"
          element={
            isLoggedIn ? (
              user?.role === "admin" ? (
                <Navigate to="/admin" />
              ) : (
                <Navigate to="/dashboard" />
              )
            ) : (
              <Login setIsLoggedIn={setIsLoggedIn} />
            )
          }
        />

        <Route path="/register" element={<Register />} />

        {/* Employee Dashboard */}
        <Route
          path="/dashboard"
          element={isLoggedIn ? <Dashboard /> : <Navigate to="/" />}
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin"
          element={
            isLoggedIn && user?.role === "admin" ? (
              <AdminDashboard />
            ) : (
              <Navigate to="/" />
            )
          }
        />

        {/* Other Routes */}
        <Route path="/add-skill" element={isLoggedIn ? <AddSkill /> : <Navigate to="/" />} />
        <Route path="/edit-skill/:skillId" element={isLoggedIn ? <EditSkill /> : <Navigate to="/" />} />
        <Route path="/saved-skills" element={isLoggedIn ? <SavedSkills /> : <Navigate to="/" />} />
        <Route path="/add-project" element={isLoggedIn ? <AddProject /> : <Navigate to="/" />} />
        <Route path="/saved-projects" element={isLoggedIn ? <SavedProjects /> : <Navigate to="/" />} />
        <Route path="/add-internship" element={isLoggedIn ? <AddInternship /> : <Navigate to="/" />} />
        <Route path="/saved-internships" element={isLoggedIn ? <SavedInternships /> : <Navigate to="/" />} />
        <Route path="/add-certification" element={isLoggedIn ? <AddCertification /> : <Navigate to="/" />} />
        <Route path="/saved-certifications" element={isLoggedIn ? <SavedCertifications /> : <Navigate to="/" />} />
        <Route path="/score" element={isLoggedIn ? <ViewScore /> : <Navigate to="/" />} />
        <Route path="/admin" element={isLoggedIn ? <AdminDashboard /> : <Navigate to="/" />}/>

      </Routes>

      {isLoggedIn && <Footer />}
    </BrowserRouter>
  );
}

export default App;
