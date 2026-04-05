import { Link, Outlet } from "react-router-dom";
import "../styles/dashboard.css";

function DashboardLayout() {

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <div className="dashboard-sidebar">

        <h2 className="logo">Student Panel</h2>

        <Link to="skills">Skills</Link>
        <Link to="projects">Projects</Link>
        <Link to="internships">Internships</Link>
        <Link to="certifications">Certifications</Link>
        <Link to="attendance">Attendance</Link>
        <Link to="ranking">Ranking</Link>
        <Link to="score">Performance</Link>

      </div>

      {/* Content */}
      <div className="dashboard-content">
        <Outlet />
      </div>

    </div>
  );
}

export default DashboardLayout;