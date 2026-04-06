import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/saved.css";

function SavedProjects() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchProjects = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/api/user/${user.id}`
      );
      const data = await res.json();
      setProjects(data.projects || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    if (!user || !user.id) {
      navigate("/");
      return;
    }

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project =>
    project.title?.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusClass = (status) => {
    if (status === "approved") return "approved-badge";
    if (status === "rejected") return "rejected-badge";
    return "pending-badge";
  };

  return (
    <div className="saved-container">

      {/* Header */}
      <div className="saved-header">
        <h2>Saved Project Details</h2>
        <span className="skill-count">
          Total Projects: {projects.length}
        </span>
      </div>

      {/* Search */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search project..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Projects Grid */}
      <div className="skills-grid">

        {filteredProjects.length === 0 && (
          <p className="no-skill">No projects found.</p>
        )}

        {filteredProjects.map((project) => (
          <div key={project._id} className="skill-card project-card">

            {/* Approval Status Badge */}
            <div className={`status-badge ${getStatusClass(project.approvalStatus)}`}>
              {project.approvalStatus || "pending"}
            </div>

            <h3>{project.title}</h3>

            <div className="skill-details">
              <p><strong>Description:</strong> {project.description}</p>
              <p><strong>Role:</strong> {project.role}</p>
              <p><strong>Technologies:</strong> {project.technologies}</p>
              <p><strong>Duration:</strong> {project.duration}</p>
              <p><strong>Team Size:</strong> {project.teamSize}</p>
              <p><strong>Project Status:</strong> {project.status}</p>
              <p><strong>Link:</strong> {project.link}</p>
            </div>

          </div>
        ))}

      </div>

      {/* Back Button */}
      <button
        className="back-btn"
        onClick={() => navigate("/dashboard")}
      >
        Back to Dashboard
      </button>

    </div>
  );
}

export default SavedProjects;