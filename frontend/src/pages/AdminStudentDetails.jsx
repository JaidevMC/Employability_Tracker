import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/admin.css";

function AdminStudentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [student, setStudent] = useState(null);
  const [activeSection, setActiveSection] = useState("skills");

  const [rejectingItem, setRejectingItem] = useState(null);
  const [rejectionReason, setRejectionReason] = useState("");

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const fetchStudent = async () => {
    const res = await fetch(`${API_BASE_URL}/api/user/${id}`);
    const data = await res.json();
    setStudent(data);
  };

  // 🔥 UPDATED FUNCTION (Instant UI update)
  const updateStatus = async (type, itemId, status) => {
    const currentDate = new Date().toISOString();

    // ✅ Update UI immediately
    setStudent(prev => {
      const updatedItems = prev[`${type}s`].map(item =>
        item._id === itemId
          ? {
              ...item,
              approvalStatus: status,
              approvalDate: status === "approved" ? currentDate : null,
              rejectionReason: status === "rejected" ? rejectionReason : ""
            }
          : item
      );

      return {
        ...prev,
        [`${type}s`]: updatedItems
      };
    });

    // ✅ Backend update
    await fetch(
      `${API_BASE_URL}/api/user/admin/update-${type}-status/${student._id}/${itemId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          approvalDate: status === "approved" ? currentDate : null,
          rejectionReason: status === "rejected" ? rejectionReason : ""
        })
      }
    );

    setRejectingItem(null);
    setRejectionReason("");
  };

  if (!student) return <h3>Loading...</h3>;

  const renderSection = (type, items, fields) => {
    if (!items || items.length === 0)
      return <p>No {type}s added.</p>;

    return items.map(item => (
      <div key={item._id} className="admin-detail-card">
        <div>
          {fields(item)}

          {item.approvalDate && (
            <p>
              <strong>Approval Date:</strong>{" "}
              {new Date(item.approvalDate).toLocaleString()}
            </p>
          )}

          {item.rejectionReason && (
            <p>
              <strong>Rejection Reason:</strong> {item.rejectionReason}
            </p>
          )}
        </div>

        <div className="admin-actions">

        {/* STATUS BADGE */}
        <span className={`status ${item.approvalStatus || "pending"}`}>
          {item.approvalStatus || "Pending"}
        </span>

        {/* SHOW APPROVE BUTTON ONLY IF NOT APPROVED */}
        {item.approvalStatus !== "approved" && (
          <button
            className="approve-btn"
            onClick={() =>
              updateStatus(type, item._id, "approved")
            }
          >
            Approve
          </button>
        )}

        {/* SHOW REJECT BUTTON ONLY IF NOT REJECTED */}
        {item.approvalStatus !== "rejected" && (
          <button
            className="reject-btn"
            onClick={() => setRejectingItem(item._id)}
          >
            Reject
          </button>
        )}

        {/* SHOW TEXTBOX ONLY WHEN CLICKING REJECT */}
        {rejectingItem === item._id &&
          item.approvalStatus !== "rejected" && (
            <div className="rejection-box">
              <textarea
                placeholder="Enter rejection reason..."
                value={rejectionReason}
                onChange={(e) =>
                  setRejectionReason(e.target.value)
                }
              />
              <button
                onClick={() =>
                  updateStatus(type, item._id, "rejected")
                }
              >
                Submit
              </button>
            </div>

            )}
        </div>
      </div>
    ));
  };

  return (
    <div className="admin-student-wrapper">
      {/* LEFT SIDEBAR */}
      <div className="student-sidebar">
        <button
          className="back-btn"
          onClick={() => navigate("/admin?tab=students")}
        >
          ← Back
        </button>

        <h3>{student.name}</h3>

        <div className="sidebar-menu">
          <button onClick={() => setActiveSection("skills")}>
            💡 Skills
          </button>
          <button onClick={() => setActiveSection("projects")}>
            📁 Projects
          </button>
          <button onClick={() => setActiveSection("internships")}>
            🏢 Internships
          </button>
          <button
            onClick={() => setActiveSection("certifications")}
          >
            📜 Certifications
          </button>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="student-content">
        <h2>{activeSection.toUpperCase()}</h2>

        {activeSection === "skills" &&
          renderSection("skill", student.skills, skill => (
            <>
              <h4>{skill.skillName}</h4>
              <p>Category: {skill.category}</p>
              <p>Level: {skill.level}</p>
              <p>Experience: {skill.experience} yrs</p>
              <p>Usage: {skill.usage}</p>
            </>
          ))}

        {activeSection === "projects" &&
          renderSection("project", student.projects, project => (
            <>
              <h4>{project.title}</h4>
              <p>{project.description}</p>
              <p>Role: {project.role}</p>
              <p>Technologies: {project.technologies}</p>
              <p>Duration: {project.duration}</p>
              <p>Team Size: {project.teamSize}</p>
              <p>Status: {project.status}</p>
              <p>Link: {project.link}</p>
            </>
          ))}

        {activeSection === "internships" &&
          renderSection(
            "internship",
            student.internships,
            intern => (
              <>
                <h4>{intern.company}</h4>
                <p>Role: {intern.role}</p>
                <p>Domain: {intern.domain}</p>
                <p>Type: {intern.type}</p>
                <p>Duration: {intern.duration} months</p>
                <p>Status: {intern.status}</p>
                <p>Paid: {intern.paid}</p>
                <p>Description: {intern.description}</p>
              </>
            )
          )}

        {activeSection === "certifications" &&
          renderSection(
            "certification",
            student.certifications,
            cert => (
              <>
                <h4>{cert.name}</h4>
                <p>Platform: {cert.platform}</p>
                <p>Domain: {cert.domain}</p>
                <p>Completion Date: {cert.completionDate}</p>
                <p>URL: {cert.url}</p>
                <p>Type: {cert.type}</p>
              </>
            )
          )}
      </div>
    </div>
  );
}

export default AdminStudentDetails;