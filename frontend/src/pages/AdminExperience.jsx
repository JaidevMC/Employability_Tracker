import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/adminExperience.css";

function AdminExperience() {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [feedbacks, setFeedbacks] = useState({});

  /* ================= LOAD ================= */

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/api/experience/admin/all`);
    const d = await res.json();
    setData(d);
  };

  useEffect(() => {
    load();
  }, []);

  /* ================= UPDATE STATUS ================= */

  const updateStatus = async (id, status) => {
    await fetch(`${API_BASE_URL}/api/experience/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status })
    });
    load();
  };

  /* ================= UPDATE FEEDBACK ================= */

  const updateFeedback = async (id) => {
    await fetch(`${API_BASE_URL}/api/experience/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        feedback: feedbacks[id] || ""
      })
    });
    load();
  };

  return (
    <div className="admin-exp-page">

      <h1>💼 Experience Review Panel</h1>

      {/* SEARCH */}
      <input
        className="admin-search"
        placeholder="🔍 Search student or company..."
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* LIST */}
      <div className="admin-exp-list">

        {data
          .filter(d =>
            d.name.toLowerCase().includes(search.toLowerCase()) ||
            d.company.toLowerCase().includes(search.toLowerCase())
          )
          .map(d => (

            <div key={d._id} className="admin-exp-card">

              {/* HEADER */}
              <div className="admin-exp-header">
                <h2>{d.company}</h2>

                <span className={`status ${d.status}`}>
                  {d.status}
                </span>
              </div>

              <p className="student-name">👤 {d.name}</p>
              <p className="role">{d.role}</p>

              {/* DETAILS */}
              <div className="admin-exp-details">
                <p><strong>Date:</strong> {d.date}</p>
                <p><strong>Rounds:</strong> {d.rounds}</p>
                <p><strong>Difficulty:</strong> {d.difficulty}</p>
              </div>

              {/* QUESTIONS */}
              <div className="admin-block">
                <h4>🧠 Questions</h4>
                <p>{d.questions}</p>
              </div>

              {/* EXPERIENCE */}
              <div className="admin-block">
                <h4>📝 Experience</h4>
                <p>{d.experience}</p>
              </div>

              {/* FEEDBACK INPUT */}
              <input
                className="feedback-input"
                placeholder="Write feedback..."
                value={feedbacks[d._id] || ""}
                onChange={(e) =>
                  setFeedbacks({
                    ...feedbacks,
                    [d._id]: e.target.value
                  })
                }
              />

              {/* SUBMIT FEEDBACK */}
              <button
                className="feedback-btn"
                onClick={() => updateFeedback(d._id)}
              >
                💬 Submit Feedback
              </button>

              {/* STATUS ACTION */}
              <div className="admin-actions">

                <button
                  className="complete-btn"
                  onClick={() => updateStatus(d._id, "completed")}
                >
                  ✔ Complete
                </button>

                <button
                  className="reject-btn"
                  onClick={() => updateStatus(d._id, "rejected")}
                >
                  ✖ Reject
                </button>

                <button
                  className="waiting-btn"
                  onClick={() => updateStatus(d._id, "waiting")}
                >
                  ⏳ Waiting
                </button>

              </div>

            </div>

          ))}

      </div>

    </div>
  );
}

export default AdminExperience;