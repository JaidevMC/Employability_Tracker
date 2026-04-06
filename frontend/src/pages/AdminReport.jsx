import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/adminSubmission.css";

function AdminReport() {

  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");
  const [feedbacks, setFeedbacks] = useState({});

  const load = async () => {
    const res = await fetch(`${API_BASE_URL}/api/submission/admin/all`);
    const d = await res.json();

    const reports = d
      .filter(x => x.type === "report")
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setData(reports);
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (id, status) => {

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

      <div className="admin-header">
        <h1>📑 Report Approval</h1>
        <p>Review student reports</p>
      </div>

      <input
        className="search-bar"
        placeholder="🔍 Search student..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-card">

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Title</th>
              <th>Status</th>
              <th>Report</th>
              <th>Feedback</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {data
              .filter(d =>
                d.name.toLowerCase().includes(search.toLowerCase())
              )
              .map(d => (

                <tr key={d._id}>

                  <td>{d.name}</td>
                  <td>{d.title}</td>

                  <td>
                    <span className={`status ${d.approvalStatus}`}>
                      {d.approvalStatus}
                    </span>
                  </td>

                  <td>
                    <a
                      href={`${API_BASE_URL}/uploads/${d.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <button className="view-btn">👁 View</button>
                    </a>
                  </td>

                  <td>
                    <input
                      className="feedback-input"
                      placeholder="Feedback..."
                      onChange={(e) =>
                        setFeedbacks({
                          ...feedbacks,
                          [d._id]: e.target.value
                        })
                      }
                    />
                  </td>

                  <td>
                    <button
                      className="approve-btn"
                      onClick={() => update(d._id, "approved")}
                    >
                      ✔ Approve
                    </button>

                    <button
                      className="reject-btn"
                      onClick={() => update(d._id, "rejected")}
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

export default AdminReport;