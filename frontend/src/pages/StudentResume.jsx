import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/submission.css";

function StudentResume() {

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);
  const [history, setHistory] = useState([]);
  const [score, setScore] = useState(0);
  const [userData, setUserData] = useState(null);

  /* LOAD DATA */
  const loadData = async () => {
    const res = await fetch(`${API_BASE_URL}/api/submission/user/${userId}`);
    const data = await res.json();
    setHistory(data.filter(d => d.type === "resume"));
  };

  const loadUser = async () => {
    const res = await fetch(`${API_BASE_URL}/api/user/${userId}`);
    const data = await res.json();
    setUserData(data);
  };

  useEffect(() => {
    loadData();
    loadUser();
  }, []);

  /* COUNTS */
  const approved = history.filter(r => r.approvalStatus === "approved").length;
  const pending = history.filter(r => r.approvalStatus === "pending").length;
  const rejected = history.filter(r => r.approvalStatus === "rejected").length;

  /* SCORE */
  useEffect(() => {

    if (!userData) return;

    const skills =
      userData.skills?.filter(s => s.approvalStatus === "approved").length || 0;

    const projects =
      userData.projects?.filter(p => p.approvalStatus === "approved").length || 0;

    const internships =
      userData.internships?.filter(i => i.approvalStatus === "approved").length || 0;

    const certs =
      userData.certifications?.filter(c => c.approvalStatus === "approved").length || 0;

    const total =
      skills * 5 +
      projects * 10 +
      internships * 15 +
      certs * 5 +
      approved * 10;

    setScore(Math.min(total, 100));

  }, [userData, approved]);

  /* UPLOAD (NO ALERT) */
  const handleSubmit = async () => {

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("userId", userId);
    formData.append("name", user.name);
    formData.append("type", "resume");
    formData.append("title", title);

    await fetch(`${API_BASE_URL}/api/submission/add`, {
      method: "POST",
      body: formData
    });

    setTitle("");
    setFile(null);
    loadData();
  };

  return (
    <div className="resume-page">

      {/* HEADER */}
      <div className="resume-header">
        <h1>💼 Career Profile Dashboard</h1>
        <p>Improve your placement readiness</p>
      </div>

      {/* 🔥 SUMMARY BOXES */}
      <div className="resume-summary">

        <div className="summary-card approved">
          <h3>Approved</h3>
          <p>{approved}</p>
        </div>

        <div className="summary-card pending">
          <h3>Pending</h3>
          <p>{pending}</p>
        </div>

        <div className="summary-card rejected">
          <h3>Rejected</h3>
          <p>{rejected}</p>
        </div>

      </div>

      {/* SCORE */}
      <div className="resume-score-card">

        <h3>📊 Profile Strength</h3>

        <div className="progress-bar">
          <div style={{ width: `${score}%` }}></div>
        </div>

        <p>{score}% Strong</p>

      </div>

      {/* UPLOAD */}
      <div className="upload-card">

        <h3>Upload Resume</h3>

        <input
          placeholder="Resume Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button onClick={handleSubmit}>
          🚀 Upload Resume
        </button>

      </div>

      {/* HISTORY */}
      <div className="history-card">

        <h3>📜 Resume History</h3>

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

                <td>{h.feedback || "-"}</td>

                <td>
                  <a
                    href={`${API_BASE_URL}/uploads/${h.fileUrl}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <button className="download-btn">⬇ View</button>
                  </a>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default StudentResume;