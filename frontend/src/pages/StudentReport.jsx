import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/submission.css";

function StudentReport() {

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [history, setHistory] = useState([]);

  /* LOAD DATA */
  const loadData = async () => {
    const res = await fetch(`${API_BASE_URL}/api/submission/user/${userId}`);
    const data = await res.json();
    setHistory(data.filter(d => d.type === "report"));
  };

  useEffect(() => {
    loadData();
  }, []);

  /* SUBMIT */
  const handleSubmit = async () => {

    if (!file) return alert("Please select PDF");

    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", userId);
    formData.append("name", user.name);
    formData.append("type", "report");
    formData.append("title", title);

    await fetch(`${API_BASE_URL}/api/submission/add`, {
      method: "POST",
      body: formData
    });

    alert("Report Submitted ✅");
    setTitle("");
    setFile(null);
    loadData();
  };

  /* COUNTS */
  const approved = history.filter(h => h.approvalStatus === "approved").length;

  /* SCORE (ONLY APPROVED COUNTS) */
  const score = Math.min(approved * 25, 100);

  return (
    <div className="report-page">

      {/* HEADER */}
      <div className="report-header">
        <h1>📑 Placement Report Dashboard</h1>
        <p>Improve your chances of getting placed</p>
      </div>

      

      {/* 🔥 SCORE CARD */}
      <div className="report-score-card">

        <h3>📊 Placement Readiness</h3>

        <div className="progress-bar">
          <div style={{ width: `${score}%` }}></div>
        </div>

        <p>{score}% Ready</p>

        {approved === 0 && <p className="tip">⚠ Upload & get approval</p>}
        {approved >= 1 && approved < 3 && <p className="tip">⚡ Add more reports</p>}
        {approved >= 3 && <p className="good">🔥 Strong Profile</p>}

      </div>

      {/* UPLOAD */}
      <div className="upload-card">

        <h3>Upload Report</h3>

        <input
          placeholder="Report Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleSubmit}>
          🚀 Submit Report
        </button>

      </div>

      {/* CHECKLIST */}
      <div className="report-checklist">
        <h3>📌 Placement Checklist</h3>

        <ul>
          <li className={approved >= 3 ? "done" : ""}>
            ✔ Minimum 3 approved reports
          </li>
          <li>✔ Include technical content</li>
          <li>✔ Clear explanation</li>
          <li>✔ Good documentation</li>
        </ul>
      </div>

      {/* HISTORY */}
      <div className="history-card">

        <h3>📜 Report History</h3>

        {history.length === 0 ? (
          <p className="empty-text">No reports submitted yet</p>
        ) : (

          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Status</th>
                <th>Feedback</th>
                <th>File</th>
              </tr>
            </thead>

            <tbody>
              {history.map(h => (
                <tr key={h._id}>

                  <td>{h.title}</td>

                  <td>
                    <span className={`status ${h.approvalStatus}`}>
                      {h.approvalStatus}
                    </span>
                  </td>

                  <td>{h.feedback || "No feedback yet"}</td>

                  <td>
                    <a
                      href={`${API_BASE_URL}/uploads/${h.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="download-btn">
                        ⬇ View
                      </button>
                    </a>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        )}

      </div>

    </div>
  );
}

export default StudentReport;