import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/adminSubmission.css";

function AdminResume() {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [feedbacks, setFeedbacks] = useState({});
  const [filter, setFilter] = useState("all");

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/api/submission/admin/all`);
    const d = await res.json();

    const resumes = d
      .filter(x => x.type === "resume")
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setData(resumes);
  };

  useEffect(() => {
    load();
  }, []);

  /* 🔥 UPDATED APPROVE/REJECT */
  const update = async (id, status, currentStatus) => {

    if (status === currentStatus) {
      alert(`Already ${status}`);
      return;
    }

    const confirmChange = window.confirm(
      `Change status from ${currentStatus} → ${status}?`
    );

    if (!confirmChange) return;

    await fetch(`${API_BASE_URL}/api/submission/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        approvalStatus: status,
        feedback: feedbacks[id] || ""
      })
    });

    load();
  };

  return (
    <div className="admin-page">

      {/* HEADER */}
      <div className="admin-header">
        <h1>📄 Resume Approval Dashboard</h1>
        <p>Review and approve student resumes</p>
      </div>

      {/* SEARCH */}
      <input
        className="search-bar"
        placeholder="🔍 Search student..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="filter-bar">
        <button className="btn-all" onClick={() => setFilter("all")}>All</button>
        <button className="btn-pending" onClick={() => setFilter("pending")}>Pending</button>
        <button className="btn-approved" onClick={() => setFilter("approved")}>Approved</button>
        <button className="btn-rejected" onClick={() => setFilter("rejected")}>Rejected</button>
      </div>

      {/* TABLE */}
      <div className="table-card">

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Title</th>
              <th>Status</th>
              <th>Resume</th>
              <th>Feedback</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {data
              .filter(d =>
                d.name.toLowerCase().includes(search.toLowerCase()) &&
                (filter === "all" || d.approvalStatus === filter)
              )
              .map(d => (

                <tr
                  key={d._id}
                  className={d.approvalStatus === "pending" ? "pending-row" : ""}
                >

                  <td>{d.name}</td>
                  <td>{d.title}</td>

                  {/* STATUS */}
                  <td>
                    <span className={`status ${d.approvalStatus}`}>
                      {d.approvalStatus.toUpperCase()}
                    </span>
                  </td>

                  {/* FULLSCREEN PREVIEW */}
                  <td>
                    <a
                      href={`${API_BASE_URL}/uploads/${d.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="view-btn">
                        👁 View
                      </button>
                    </a>
                  </td>

                  {/* FEEDBACK */}
                  <td>
                    <input
                      className="feedback-input"
                      placeholder="Write feedback..."
                      onChange={(e) =>
                        setFeedbacks({
                          ...feedbacks,
                          [d._id]: e.target.value
                        })
                      }
                    />
                  </td>

                  {/* ACTION */}
                  <td>

                    <button
                      className="approve-btn"
                      onClick={() => update(d._id, "approved", d.approvalStatus)}
                    >
                      ✔ Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => update(d._id, "rejected", d.approvalStatus)}
                    >
                      ✖ Reject
                    </button>

                  </td>

                </tr>

              ))}

          </tbody>
        </table>

      </div>

    </div>
  );
}

export default AdminResume;