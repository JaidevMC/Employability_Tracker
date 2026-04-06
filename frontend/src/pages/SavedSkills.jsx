import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/saved.css";

function SavedSkills() {
  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const getStatusClass = (status) => {
    if (status === "approved") return "approved-badge";
    if (status === "rejected") return "rejected-badge";
    return "pending-badge";
  };

  const fetchSkills = async () => {
    const res = await fetch(
      `${API_BASE_URL}/api/user/${user.id}`
    );
    const data = await res.json();
    setSkills(data.skills || []);
  };

  useEffect(() => {
    if (!user || !user.id) {
      navigate("/");
      return;
    }

    fetchSkills();
  }, []);

  const handleDelete = async (skillId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmDelete) return;

    await fetch(
      `${API_BASE_URL}/api/user/delete-skill/${user.id}/${skillId}`,
      { method: "DELETE" }
    );

    fetchSkills();
  };

  const filteredSkills = skills.filter(skill =>
    skill.skillName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="saved-container">

      <div className="saved-header">
        <h2>Saved Skill Details</h2>
        <span className="skill-count">
          Total Skills: {skills.length}
        </span>
      </div>

      <input
        className="search-bar"
        type="text"
        placeholder="Search skill..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="skills-grid">

        {filteredSkills.length === 0 && (
          <p className="no-skill">No skills found.</p>
        )}

        {filteredSkills.map((skill) => (
          <div key={skill._id} className="skill-card project-card">

            <div className={`status-badge ${getStatusClass(skill.approvalStatus)}`}>
              {skill.approvalStatus || "pending"}
            </div>

            <h3>{skill.skillName}</h3>

            <div className="skill-details">
              <p><strong>Category:</strong> {skill.category}</p>
              <p><strong>Level:</strong> {skill.level}</p>
              <p><strong>Experience:</strong> {skill.experience} yrs</p>
              <p><strong>Usage:</strong> {skill.usage}</p>
            </div>

            <div className="skill-actions">
              <button
                className="edit-btn"
                onClick={() => navigate(`/edit-skill/${skill._id}`)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => handleDelete(skill._id)}
              >
                Delete
              </button>
            </div>

          </div>
        ))}
      </div>

      <button
        className="back-btn"
        onClick={() => navigate("/dashboard")}
      >
        Back to Dashboard
      </button>
    </div>
  );
}

export default SavedSkills;