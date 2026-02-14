import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function SavedSkills() {
  const [skills, setSkills] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const fetchSkills = async () => {
    const res = await fetch(
      `http://127.0.0.1:5000/api/user/${user.id}`
    );
    const data = await res.json();
    setSkills(data.skills || []);
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  const handleDelete = async (skillId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this skill?"
    );

    if (!confirmDelete) return;

    await fetch(
      `http://127.0.0.1:5000/api/user/delete-skill/${user.id}/${skillId}`,
      { method: "DELETE" }
    );

    fetchSkills();
  };

  const filteredSkills = skills.filter(skill =>
    skill.skillName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="saved-container">
      {/* Header */}
      <div className="saved-header">
        <h2>Saved Skill Details</h2>
        <span className="skill-count">
          Total Skills: {skills.length}
        </span>
      </div>

      {/* Search */}
      <input
        className="search-bar"
        type="text"
        placeholder="Search skill..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Skill Cards */}
      <div className="skills-grid">
        {filteredSkills.length === 0 && (
          <p className="no-skill">No skills found.</p>
        )}

        {filteredSkills.map((skill) => (
          <div key={skill._id} className="skill-card">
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

export default SavedSkills;
