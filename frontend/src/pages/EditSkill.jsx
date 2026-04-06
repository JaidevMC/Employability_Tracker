import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/forms.css";

function EditSkill() {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const [skillName, setSkillName] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [experience, setExperience] = useState("");
  const [usage, setUsage] = useState("");

  // Fetch existing skill details
  useEffect(() => {
    const fetchSkill = async () => {
      const res = await fetch(
        `${API_BASE_URL}/api/user/${user.id}`
      );
      const data = await res.json();

      const skill = data.skills.find(s => s._id === skillId);

      if (skill) {
        setSkillName(skill.skillName);
        setCategory(skill.category);
        setLevel(skill.level);
        setExperience(skill.experience);
        setUsage(skill.usage);
      }
    };

    fetchSkill();
  }, [skillId]);

  // Update skill
  const handleUpdate = async () => {
    await fetch(
      `${API_BASE_URL}/api/user/edit-skill/${user.id}/${skillId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          skillName,
          category,
          level,
          experience,
          usage
        })
      }
    );

    navigate("/saved-skills");
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2>Edit Skill</h2>

        <label>Skill Name</label>
        <input
          value={skillName}
          onChange={(e) => setSkillName(e.target.value)}
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option>Technical Skill</option>
          <option>Soft Skill</option>
        </select>

        <label>Level</label>
        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>

        <label>Experience</label>
        <input
          type="number"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <label>Usage</label>
        <select
          value={usage}
          onChange={(e) => setUsage(e.target.value)}
        >
          <option>Project Work</option>
          <option>Daily Office Work</option>
          <option>Training / Learning</option>
        </select>

        <button className="primary-btn" onClick={handleUpdate}>
          Update Skill
        </button>
      </div>
    </div>
  );
}

export default EditSkill;