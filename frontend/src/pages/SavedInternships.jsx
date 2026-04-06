import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/saved.css";

function SavedInternships() {
  const [internships, setInternships] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const getStatusClass = (status) => {
    if (status === "approved") return "approved-badge";
    if (status === "rejected") return "rejected-badge";
    return "pending-badge";
  };

  const fetchInternships = async () => {
    const res = await fetch(
      `${API_BASE_URL}/api/user/${user.id}`
    );
    const data = await res.json();
    setInternships(data.internships || []);
  };

  useEffect(() => {
    if (!user || !user.id) {
      navigate("/");
      return;
    }

    fetchInternships();
  }, []);

  const filteredInternships = internships.filter(intern =>
    intern.company?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="saved-container">

      <div className="saved-header">
        <h2>Saved Internship Details</h2>
        <span className="skill-count">
          Total Internships: {internships.length}
        </span>
      </div>

      <input
        className="search-bar"
        type="text"
        placeholder="Search company..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="skills-grid">

        {filteredInternships.length === 0 && (
          <p className="no-skill">No internships found.</p>
        )}

        {filteredInternships.map((intern) => (
          <div key={intern._id} className="skill-card project-card">

            <div className={`status-badge ${getStatusClass(intern.approvalStatus)}`}>
              {intern.approvalStatus || "pending"}
            </div>

            <h3>{intern.company}</h3>

            <div className="skill-details">
              <p><strong>Role:</strong> {intern.role}</p>
              <p><strong>Domain:</strong> {intern.domain}</p>
              <p><strong>Type:</strong> {intern.type}</p>
              <p><strong>Duration:</strong> {intern.duration} months</p>
              <p><strong>Status:</strong> {intern.status}</p>
              <p><strong>Paid:</strong> {intern.paid}</p>
              <p><strong>Description:</strong> {intern.description}</p>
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

export default SavedInternships;