import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/forms.css";

function AddInternship() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [domain, setDomain] = useState("");
  const [type, setType] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");
  const [paid, setPaid] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!company || !role) {
      setMessage("Please fill required fields");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/add-internship/${user.id}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            company,
            role,
            domain,
            type,
            duration,
            status,
            paid,
            description
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Error saving internship");
        return;
      }

      setMessage("Internship saved successfully!");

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
        <h2>Add Internship</h2>
        <p className="form-subtitle">
          Enter your internship experience details
        </p>

        <label>Company Name</label>
        <input
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="e.g., Infosys, TCS, Zoho"
        />

        <label>Internship Role</label>
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g., Software Developer Intern"
        />

        <label>Domain / Technology</label>
        <input
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          placeholder="e.g., Web Development"
        />

        <label>Internship Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Select</option>
          <option>Onsite</option>
          <option>Remote</option>
          <option>Hybrid</option>
        </select>

        <label>Duration (Months)</label>
        <input
          type="number"
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
        />

        <label>Internship Status</label>
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Select</option>
          <option>Completed</option>
          <option>Ongoing</option>
        </select>

        <label>Paid Internship</label>
        <select value={paid} onChange={(e) => setPaid(e.target.value)}>
          <option value="">Select</option>
          <option>No</option>
          <option>Yes</option>
        </select>

        <label>Work Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Briefly describe your work"
        />

        {message && (
          <p style={{ color: message.includes("success") ? "green" : "red" }}>
            {message}
          </p>
        )}

        <button className="primary-btn" onClick={handleSubmit}>
          Submit Internship
        </button>
      </div>
    </div>
  );
}

export default AddInternship;