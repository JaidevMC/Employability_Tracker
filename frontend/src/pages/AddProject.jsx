import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/forms.css";

function AddProject() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [role, setRole] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [duration, setDuration] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [status, setStatus] = useState("");
  const [link, setLink] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    if (!title || !description) {
      setMessage("Please fill required fields");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/add-project/${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            title,
            description,
            role,
            technologies,
            duration,
            teamSize,
            status,
            link
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Error saving project");
        return;
      }

      setMessage("Project saved successfully!");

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
        <h2>Add Project</h2>
        <p className="form-subtitle">
          Enter project details as required by your manager
        </p>

        <label>Project Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label>Project Description</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the project, objectives, and outcome"
        />

        <label>Your Role</label>
        <input
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <label>Technologies Used</label>
        <input
          value={technologies}
          onChange={(e) => setTechnologies(e.target.value)}
        />

        <label>Project Duration</label>
        <input
          value={duration}
          onChange={(e) => setDuration(e.target.value)}
          placeholder="e.g. Jan 2024 - Mar 2024"
        />

        <label>Team Size</label>
        <input
          type="number"
          value={teamSize}
          onChange={(e) => setTeamSize(e.target.value)}
        />

        <label>Project Status</label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="">Select</option>
          <option>Completed</option>
          <option>Ongoing</option>
          <option>On Hold</option>
        </select>

        <label>Project Link</label>
        <input
          value={link}
          onChange={(e) => setLink(e.target.value)}
        />

        {message && (
          <p style={{ color: message.includes("success") ? "green" : "red" }}>
            {message}
          </p>
        )}

        <button className="primary-btn" onClick={handleSubmit}>
          Submit Project
        </button>
      </div>
    </div>
  );
}

export default AddProject;