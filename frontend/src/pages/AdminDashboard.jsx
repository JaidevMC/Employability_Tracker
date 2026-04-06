import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import "../styles/admin.css";

function AdminDashboard({ setIsLoggedIn }) {

  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");

  const [selectedId, setSelectedId] = useState("");
  const [totalClasses, setTotalClasses] = useState("");
  const [attendedClasses, setAttendedClasses] = useState("");
  const [submissions, setSubmissions] = useState([]);

  const [notifications, setNotifications] = useState([]);
const [showNotif, setShowNotif] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_BASE_URL}/api/user/admin/all-users`)
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.log(err));
  }, []);
  useEffect(() => {
  fetch(`${API_BASE_URL}/api/submission/admin/all`)
    .then(res => res.json())
    .then(setSubmissions);
}, []);

  useEffect(() => {
  fetch(`${API_BASE_URL}/api/notification/admin`)
    .then(res => res.json())
    .then(setNotifications);
}, []);

const handleDone = (id) => {
  fetch(`${API_BASE_URL}/api/notification/read/${id}`, {
    method: "PUT"
  });

  setNotifications(prev => prev.filter(n => n._id !== id));
};

useEffect(() => {
  const handleClickOutside = (e) => {
    if (!e.target.closest(".notif-container")) {
      setShowNotif(false);
    }
  };

  document.addEventListener("click", handleClickOutside);

  return () => {
    document.removeEventListener("click", handleClickOutside);
  };
}, []);

  const students = users.filter(u => u.role !== "admin");

  /* ================= APPROVAL SUMMARY ================= */

  const pendingBase = students.reduce((sum, u) => {

  const skillPending =
    u.skills?.filter(s => s.approvalStatus === "pending").length || 0;

  const projectPending =
    u.projects?.filter(p => p.approvalStatus === "pending").length || 0;

  const internshipPending =
    u.internships?.filter(i => i.approvalStatus === "pending").length || 0;

  const certificationPending =
    u.certifications?.filter(c => c.approvalStatus === "pending").length || 0;

  return sum + skillPending + projectPending + internshipPending + certificationPending;

}, 0);

const submissionPending = submissions.filter(
  s => s.approvalStatus === "pending"
).length;

const pending = pendingBase + submissionPending;

const approvedBase = students.reduce((sum, u) => {

  const skillApproved =
    u.skills?.filter(s => s.approvalStatus === "approved").length || 0;

  const projectApproved =
    u.projects?.filter(p => p.approvalStatus === "approved").length || 0;

  const internshipApproved =
    u.internships?.filter(i => i.approvalStatus === "approved").length || 0;

  const certificationApproved =
    u.certifications?.filter(c => c.approvalStatus === "approved").length || 0;

  return sum + skillApproved + projectApproved + internshipApproved + certificationApproved;

}, 0);

const submissionApproved = submissions.filter(
  s => s.approvalStatus === "approved"
).length;
const approved = approvedBase + submissionApproved;

const rejectedBase = students.reduce((sum, u) => {

  const skillRejected =
    u.skills?.filter(s => s.approvalStatus === "rejected").length || 0;

  const projectRejected =
    u.projects?.filter(p => p.approvalStatus === "rejected").length || 0;

  const internshipRejected =
    u.internships?.filter(i => i.approvalStatus === "rejected").length || 0;

  const certificationRejected =
    u.certifications?.filter(c => c.approvalStatus === "rejected").length || 0;

  return sum + skillRejected + projectRejected + internshipRejected + certificationRejected;

}, 0);

const submissionRejected = submissions.filter(
  s => s.approvalStatus === "rejected"
).length;

const rejected = rejectedBase + submissionRejected;

  /* ================= PERFORMANCE SCORE ================= */

  const getScore = (u) => {

  const approvedSkills =
    u.skills?.filter(s => s.approvalStatus === "approved").length || 0;

  const approvedProjects =
    u.projects?.filter(p => p.approvalStatus === "approved").length || 0;

  const approvedInternships =
    u.internships?.filter(i => i.approvalStatus === "approved").length || 0;

  const approvedCertifications =
    u.certifications?.filter(c => c.approvalStatus === "approved").length || 0;

  const userSubs = submissions.filter(
    s => String(s.userId) === String(u._id)
  );

  const approvedResume = userSubs.filter(
    s => s.type === "resume" && s.approvalStatus === "approved"
  ).length;

  const approvedReport = userSubs.filter(
    s => s.type === "report" && s.approvalStatus === "approved"
  ).length;

  const total = u.attendance?.totalClasses || 0;
  const attended = u.attendance?.attendedClasses || 0;

  const attendancePercent =
    total > 0 ? (attended / total) * 100 : 0;

  const score =
    approvedSkills * 5 +
    approvedProjects * 10 +
    approvedInternships * 15 +
    approvedCertifications * 5 +
    approvedResume * 10 +      
    approvedReport * 10 + 
    attendancePercent * 0.5;

  return Math.round(score);
};

  const ranking = [...students]
    .sort((a, b) => getScore(b) - getScore(a))
    .slice(0, 5);

  /* ================= SKILL CHART ================= */

  const skillMap = {};

  students.forEach(u => {
    u.skills?.forEach(s => {
      const name = s.skillName;
      skillMap[name] = (skillMap[name] || 0) + 1;
    });
  });

  const chartData = Object.entries(skillMap)
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count
    }));

  /* ================= ATTENDANCE UPDATE ================= */

  const handleUpdateAttendance = async () => {

    if (!selectedId) return alert("Select a student");

    await fetch(
      `${API_BASE_URL}/api/user/admin/update-attendance/${selectedId}`,
      {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          totalClasses: Number(totalClasses),
          attendedClasses: Number(attendedClasses),
        }),
      }
    );

    alert("Attendance Updated Successfully");

    setTotalClasses("");
    setAttendedClasses("");
  };

  const percentage =
    totalClasses > 0
      ? ((attendedClasses / totalClasses) * 100).toFixed(1)
      : 0;

  return (

    <div className="admin-wrapper">

      {/* SIDEBAR */}

      <div className="admin-sidebar">

        <h2 className="logo">Employability Admin</h2>

        <button onClick={() => setActiveTab("overview")}>📊 Overview</button>
        <button onClick={() => setActiveTab("students")}>👨‍🎓 Students</button>
        <button onClick={() => navigate("attendance")}>📝 Attendance</button>
        <button onClick={() => navigate("/admin/performance")}>📈 Performance</button>
        <button onClick={() => navigate("/admin/experience")}>💼 Experience</button>
        <button onClick={() => navigate("/admin/ranking")}>🏆 Ranking</button>
        <button onClick={() => navigate("/admin/resume")}>📄 Resume</button>
        <button onClick={() => navigate("/admin/report")}>📑 Report</button>

      </div>

      {/* CONTENT */}

      <div className="admin-content">
        <div className="admin-top-bar">
          <div className="notif-container">

  <div
    className="bell"
    onClick={(e) => {
      e.stopPropagation();
      setShowNotif(!showNotif);
    }}
  >
    🔔
    {notifications.length > 0 && (
      <span className="badge">{notifications.length}</span>
    )}
  </div>

  {showNotif && (
    <div
      className="notif-popup"
      onClick={(e) => e.stopPropagation()}
    >

      <h4>Admin Notifications</h4>

      {notifications.length === 0 ? (
        <p>No notifications</p>
      ) : (
        notifications.map(n => (
          <div key={n._id} className="notif-card">
            <span>{n.message}</span>

            <button
              className="done-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleDone(n._id);
              }}
            >
              Done
            </button>
          </div>
        ))
      )}

    </div>
  )}

</div>
            <button
              className="logout-btn"
              onClick={() => {
                localStorage.removeItem("user");
                setIsLoggedIn(false);
                navigate("/", { replace: true });
              }}
            >
              Logout
            </button>
          </div>

        {/* ================= OVERVIEW ================= */}

        {activeTab === "overview" && (

          <>
            <h1>Dashboard Overview</h1>

            {/* ANALYTICS CARDS */}

            <div className="admin-cards">

              <div className="admin-card gradient1">
                <h3>Total Students</h3>
                <p>{students.length}</p>
              </div>

              <div className="admin-card gradient2">
                <h3>Total Skills</h3>
                <p>{students.reduce((sum, u) => sum + (u.skills?.length || 0), 0)}</p>
              </div>

              <div className="admin-card gradient3">
                <h3>Total Projects</h3>
                <p>{students.reduce((sum, u) => sum + (u.projects?.length || 0), 0)}</p>
              </div>

              <div className="admin-card gradient4">
                <h3>Total Certifications</h3>
                <p>{students.reduce((sum, u) => sum + (u.certifications?.length || 0), 0)}</p>
              </div>
              
              <div className="admin-card gradient5">
                <h3>Total Internships</h3>
                <p>{students.reduce((sum, u) => sum + (u.internships?.length || 0), 0)}</p>
              </div>

            </div>

            {/* APPROVAL SUMMARY */}

            <div className="admin-section">

              <h2>Approval Summary</h2>

              <p>Approved Items: {approved}</p>
              <p>Pending Approvals: {pending}</p>
              <p>Rejected Items: {rejected}</p>

            </div>

            {/* TOP STUDENTS */}

            <div className="admin-section">

              <h2>Top Performing Students</h2>

              <table>

                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Name</th>
                    <th>Score</th>
                  </tr>
                </thead>

                <tbody>

                  {ranking.map((s, i) => (
                    <tr key={s._id}>
                      <td>{i + 1}</td>
                      <td>{s.name}</td>
                      <td>{getScore(s)}</td>
                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

            {/* SKILL CHART */}

            <div className="admin-section">

              <h2>Top Skills</h2>

              <ResponsiveContainer width="100%" height={300}>

                <BarChart data={chartData}>

                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill="#2563eb" />

                </BarChart>

              </ResponsiveContainer>

            </div>

            {/* ACTIVITY FEED */}

            <div className="admin-section">

              <h2>Recent Student Activity</h2>

              <ul>

                {students.slice(0, 5).map(u => (
                  <li key={u._id}>{u.name} updated profile</li>
                ))}

              </ul>

            </div>

          </>
        )}

        {/* ================= STUDENTS ================= */}

        {activeTab === "students" && (

          <>
            <h1>Student Management</h1>

            <input
              type="text"
              placeholder="Search student..."
              className="admin-search"
              onChange={(e) => setSearch(e.target.value)}
            />

            <div className="student-name-list">

              {students
                .filter(user =>
                  user.name.toLowerCase().includes(search.toLowerCase())
                )
                .map(user => (

                  <div
                    key={user._id}
                    className="student-name-item"
                    onClick={() => navigate(`/admin/student/${user._id}`)}
                  >
                    {user.name}
                  </div>

                ))}

            </div>

          </>
        )}

        {/* ================= ATTENDANCE ================= */}

        {activeTab === "attendance" && (

          <>
            <h1>📅 Attendance Management</h1>

            <div className="attendance-wrapper">

              <div className="attendance-card">

                <label>Select Student</label>

                <select
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                >

                  <option value="">-- Select Student --</option>

                  {students.map((stu) => (
                    <option key={stu._id} value={stu._id}>
                      {stu.name}
                    </option>
                  ))}

                </select>

              </div>

              <div className="attendance-grid">

                <div className="attendance-card">
                  <label>Total Classes</label>
                  <input
                    type="number"
                    value={totalClasses}
                    onChange={(e) => setTotalClasses(e.target.value)}
                  />
                </div>

                <div className="attendance-card">
                  <label>Attended Classes</label>
                  <input
                    type="number"
                    value={attendedClasses}
                    onChange={(e) => setAttendedClasses(e.target.value)}
                  />
                </div>

                <div className="attendance-card percentage-card">
                  <label>Attendance %</label>
                  <h2>{percentage}%</h2>
                </div>

              </div>

              <button
                className="attendance-btn"
                onClick={handleUpdateAttendance}
              >
                Update Attendance
              </button>

            </div>

          </>
        )}

      </div>

    </div>
  );
}

export default AdminDashboard;