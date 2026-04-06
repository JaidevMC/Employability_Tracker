import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/saved.css";

function SavedCertifications() {
  const [certifications, setCertifications] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const getStatusClass = (status) => {
    if (status === "approved") return "approved-badge";
    if (status === "rejected") return "rejected-badge";
    return "pending-badge";
  };

  useEffect(() => {
    if (!user || !user.id) {
      navigate("/");
      return;
    }

    fetch(`${API_BASE_URL}/api/user/${user.id}`)
      .then(res => res.json())
      .then(data => {
        setCertifications(data.certifications || []);
      })
      .catch(err => console.log(err));

  }, []);

  const filteredCertifications = certifications.filter(cert =>
    cert.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="saved-container">

      <div className="saved-header">
        <h2>Saved Certification Details</h2>
        <span className="skill-count">
          Total Certifications: {certifications.length}
        </span>
      </div>

      <input
        className="search-bar"
        type="text"
        placeholder="Search certification..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="skills-grid">

        {filteredCertifications.length === 0 && (
          <p className="no-skill">No certifications found.</p>
        )}

        {filteredCertifications.map((cert) => (
          <div key={cert._id} className="skill-card project-card">

            <div className={`status-badge ${getStatusClass(cert.approvalStatus)}`}>
              {cert.approvalStatus || "pending"}
            </div>

            <h3>{cert.name}</h3>

            <div className="skill-details">
              <p><strong>Platform:</strong> {cert.platform}</p>
              <p><strong>Domain:</strong> {cert.domain}</p>
              <p><strong>Completion Date:</strong> {cert.completionDate}</p>
              <p><strong>Certificate URL:</strong> {cert.url}</p>
              <p><strong>Type:</strong> {cert.type}</p>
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

export default SavedCertifications;
