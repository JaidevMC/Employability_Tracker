import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/forms.css";

function AddSkill() {
  const navigate = useNavigate();

  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [experience, setExperience] = useState("");
  const [usage, setUsage] = useState("");
  const [message, setMessage] = useState("");

  const user = JSON.parse(localStorage.getItem("user"));

  const handleSubmit = async () => {
    if (!skillName || !category || !level) {
      setMessage("Please fill all required fields");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/user/add-skill/${user.id}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            skillName,
            category,
            level,
            experience,
            usage,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || "Error saving skill");
        return;
      }

      setMessage("Skill saved successfully!");

      // Redirect to dashboard after 1.5 sec
      setTimeout(() => {
        navigate("/dashboard");
      }, 1500);

    } catch (err) {
      setMessage("Server error");
    }
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Add Skill</h2>
        <p className="form-subtitle">
          Update your professional skill details
        </p>

        <label>Skill Name</label>
        <input
          placeholder="e.g., Java, React, Python"
          value={skillName}
          onChange={(e) => setSkillName(e.target.value)}
        />

        <label>Skill Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select</option>
          <option>Technical Skill</option>
          <option>Soft Skill</option>
        </select>

        <label>Proficiency Level</label>
        <select value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">Select</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <label>Years of Experience</label>
        <input
          type="number"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <label>Skill Usage</label>
        <select value={usage} onChange={(e) => setUsage(e.target.value)}>
          <option value="">Select</option>
          <option>Project Work</option>
          <option>Daily Work</option>
          <option>Training / Learning</option>
        </select>

        {message && (
          <p style={{ color: message.includes("success") ? "green" : "red" }}>
            {message}
          </p>
        )}

        <button className="primary-btn" onClick={handleSubmit}>
          Submit Skill
        </button>
      </div>
    </div>
  );
}

export default AddSkill;