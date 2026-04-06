import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/forms.css";

function AddCertification() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState("");
  const [platform, setPlatform] = useState("");
  const [domain, setDomain] = useState("");
  const [completionDate, setCompletionDate] = useState("");
  const [certificateUrl, setCertificateUrl] = useState("");
  const [type, setType] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!name || !platform || !domain || !completionDate || !type) {
      setMessage("Please fill all required fields");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/add-certification/${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            name,
            platform,
            domain,
            completionDate,
            certificateUrl,
            type
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Error saving certification");
        return;
      }

      setMessage("Certification saved successfully!");

      setTimeout(() => {
        navigate("/dashboard");
      }, 1200);

    } catch (err) {
      setMessage("Server error");
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Add Certification</h2>
        <p className="form-subtitle">
          Enter your certification details
        </p>

        <label>Certification Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Java Programming"
        />

        <label>Certificate Provider</label>
        <input
          value={platform}
          onChange={(e) => setPlatform(e.target.value)}
          placeholder="e.g., Coursera, NPTEL, Udemy"
        />

        <label>Technology / Domain</label>
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="e.g., Java, Web Development"
        />

        <label>Completion Date</label>
        <input
          type="date"
          value={completionDate}
          onChange={(e) => setCompletionDate(e.target.value)}
        />

        <label>Certificate ID / URL</label>
        <input
          value={certificateUrl}
          onChange={(e) => setCertificateUrl(e.target.value)}
          placeholder="Optional"
        />

        <label>Certification Type</label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Select</option>
          <option>Technical</option>
          <option>Soft Skill</option>
          <option>Management</option>
        </select>

        {message && (
          <p style={{ color: message.includes("success") ? "green" : "red" }}>
            {message}
          </p>
        )}

        <button className="primary-btn" onClick={handleSubmit}>
          Submit Certification
        </button>
      </div>
    </div>
  );
}

export default AddCertification;