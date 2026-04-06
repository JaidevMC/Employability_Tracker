import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/studentExperience.css";

function StudentExperience() {

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  const [form, setForm] = useState({
    company: "",
    role: "",
    date: "",
    rounds: "",
    difficulty: "",
    questions: "",
    experience: "",
    status: ""
  });

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  /* ================= LOAD ================= */

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/api/experience/user/${userId}`);
    const d = await res.json();
    setData(d);
  };

  useEffect(() => {
    load();
  }, []);

  /* ================= ADD / UPDATE ================= */

  const handleSubmit = async () => {

    if (!form.company || !form.role) return;

    const url = editId
      ? `${API_BASE_URL}/api/experience/update/${editId}`
      : `${API_BASE_URL}/api/experience/add`;

    const method = editId ? "PUT" : "POST";

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        userId,
        name: user.name
      })
    });

    /* RESET */
    setForm({
      company: "",
      role: "",
      date: "",
      rounds: "",
      difficulty: "",
      questions: "",
      experience: "",
      status: ""
    });

    setEditId(null);
    load();
  };

  /* ================= EDIT ================= */

  const handleEdit = (d) => {
    setForm({
      company: d.company,
      role: d.role,
      date: d.date,
      rounds: d.rounds,
      difficulty: d.difficulty,
      questions: d.questions,
      experience: d.experience,
      status: d.status
    });
    setEditId(d._id);
  };

  /* ================= DELETE ================= */

  const handleDelete = async (id) => {
    await fetch(`${API_BASE_URL}/api/experience/delete/${id}`, {
      method: "DELETE"
    });
    load();
  };

  /* ================= UI ================= */

  return (
    <div className="exp-page">

      <h1>💼 Placement Experience Tracker</h1>

      {/* SEARCH */}
      <input
        className="search-bar"
        placeholder="🔍 Search company..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* FORM */}
      <div className="exp-card">

        <h3>{editId ? "✏️ Edit Experience" : "➕ Add Experience"}</h3>

        <div className="form-grid">

          <input
            value={form.company}
            placeholder="Company"
            onChange={e => setForm({ ...form, company: e.target.value })}
          />

          <input
            value={form.role}
            placeholder="Role"
            onChange={e => setForm({ ...form, role: e.target.value })}
          />

          <input
            type="date"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
          />

          <input
            value={form.rounds}
            placeholder="Rounds"
            onChange={e => setForm({ ...form, rounds: e.target.value })}
          />

          <select
            value={form.difficulty}
            onChange={e => setForm({ ...form, difficulty: e.target.value })}
          >
            <option value="">Difficulty</option>
            <option>Easy</option>
            <option>Medium</option>
            <option>Hard</option>
          </select>

          {/* STATUS */}
          <select
            value={form.status}
            onChange={e => setForm({ ...form, status: e.target.value })}
          >
            <option value="">Select Status</option>
            <option value="completed">Completed</option>
            <option value="rejected">Rejected</option>
            <option value="waiting">Waiting</option>
          </select>

        </div>

        {/* TEXT AREAS */}
        <textarea
          className="big-text"
          value={form.questions}
          placeholder="Questions Asked"
          onChange={e => setForm({ ...form, questions: e.target.value })}
        />

        <textarea
          className="big-text"
          value={form.experience}
          placeholder="Detailed Experience"
          onChange={e => setForm({ ...form, experience: e.target.value })}
        />

        <button onClick={handleSubmit}>
          {editId ? "Update Experience" : "Submit Experience"}
        </button>

      </div>

      {/* HISTORY */}
      <div className="exp-history">

        <h3>📜 Experience History</h3>

        {data
          .filter(d =>
            d.company.toLowerCase().includes(search.toLowerCase())
          )
          .map(d => (

            <div key={d._id} className="exp-item">

              <div className="exp-header">
                <h2>{d.company}</h2>

                <div className="status-feedback">

                  <span className={`status ${d.status}`}>
                    {d.status}
                  </span>

                  {d.feedback && (
                    <p className="feedback">
                      💬 {d.feedback}
                    </p>
                  )}

                </div>
              </div>

              <p className="role">{d.role}</p>

              <div className="exp-details">
                <p><strong>Date:</strong> {d.date}</p>
                <p><strong>Rounds:</strong> {d.rounds}</p>
                <p><strong>Difficulty:</strong> {d.difficulty}</p>
              </div>

              <div className="exp-block">
                <h4>🧠 Questions</h4>
                <p>{d.questions || "-"}</p>
              </div>

              <div className="exp-block">
                <h4>📝 Experience</h4>
                <p>{d.experience || "-"}</p>
              </div>

              <div className="exp-actions">
                <button className="edit-btn" onClick={() => handleEdit(d)}>
                  ✏️ Edit
                </button>

                <button className="delete-btn" onClick={() => handleDelete(d._id)}>
                  🗑 Delete
                </button>
              </div>

            </div>

          ))}

      </div>

    </div>
  );
}

export default StudentExperience;