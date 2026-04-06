import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";
import "../styles/dashboard.css";

function Dashboard({ setIsLoggedIn }) {
  const navigate = useNavigate();

  const [userData, setUserData] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [savedOpen, setSavedOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;
  const [notifications, setNotifications] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  /* 🔔 DONE FUNCTION */
  const handleDone = (id) => {
    fetch(`${API_BASE_URL}/api/notification/read/${id}`, {
      method: "PUT"
    });

    // remove instantly
    setNotifications(prev => prev.filter(n => n._id !== id));
  };

  /* 📊 FETCH USER DATA */
  useEffect(() => {
    if (!userId) return;

    fetch(`${API_BASE_URL}/api/user/${userId}`)
      .then(res => res.json())
      .then(data => setUserData(data));
  }, [userId]);

  /* 🔔 FETCH NOTIFICATIONS */
  useEffect(() => {
    if (!userId) return;

    fetch(`${API_BASE_URL}/api/notification/${userId}`)
      .then(res => res.json())
      .then(data => {
        console.log("NOTIFICATIONS:", data);
        setNotifications(data);
      });
  }, [userId]);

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

  /* 🔥 UNREAD COUNT */
  const unreadCount = notifications.length;

  /* STATUS COUNTS */

  const totalPending =
    (userData?.skills?.filter(s => s.approvalStatus === "pending").length || 0) +
    (userData?.projects?.filter(p => p.approvalStatus === "pending").length || 0) +
    (userData?.internships?.filter(i => i.approvalStatus === "pending").length || 0) +
    (userData?.certifications?.filter(c => c.approvalStatus === "pending").length || 0);

  const totalApproved =
    (userData?.skills?.filter(s => s.approvalStatus === "approved").length || 0) +
    (userData?.projects?.filter(p => p.approvalStatus === "approved").length || 0) +
    (userData?.internships?.filter(i => i.approvalStatus === "approved").length || 0) +
    (userData?.certifications?.filter(c => c.approvalStatus === "approved").length || 0);

  const totalRejected =
    (userData?.skills?.filter(s => s.approvalStatus === "rejected").length || 0) +
    (userData?.projects?.filter(p => p.approvalStatus === "rejected").length || 0) +
    (userData?.internships?.filter(i => i.approvalStatus === "rejected").length || 0) +
    (userData?.certifications?.filter(c => c.approvalStatus === "rejected").length || 0);
  return (

    <div className="dashboard-layout">

      {/* SIDEBAR */}

      <div className={`dashboard-sidebar ${sidebarOpen ? "open" : ""}`}>
        <Link to="/dashboard" onClick={() => setSidebarOpen(false)}>🏠 Overview</Link>
        <div
          className="sidebar-item"
          onClick={() => setSavedOpen(!savedOpen)}
        >
          📁 Saved Details ▾
        </div>

        {savedOpen && (
          <div className="sidebar-submenu">

            <Link to="/saved-skills">Saved Skills</Link>
            <Link to="/saved-projects">Submitted Projects</Link>
            <Link to="/saved-internships">Submitted Internships</Link>
            <Link to="/saved-certifications">Submitted Certifications</Link>

          </div>
        )}
        <Link to="/attendance">📅 Attendance</Link>
        <Link to="/my-performance" className="sidebar-link">📊 Performance</Link>
        <Link to="/ranking">🏆 Ranking</Link>
        <Link to="/resume">📄 Resume Upload</Link>
        <Link to="/report">📑 Report Submission</Link>
        <Link to="/experience">💼 Placement Experience</Link>
        <Link to="/profile">👤 Profile</Link>
      </div>

      {/* MAIN DASHBOARD */}

      <div className="student-dashboard">
        <div className="notif-container">

          <div className="bell" onClick={() => setShowNotif(!showNotif)}>
            🔔
            {unreadCount > 0 && (
              <span className="badge">{unreadCount}</span>
            )}
          </div>

          {showNotif && (
            <div className="notif-popup" onClick={(e) => e.stopPropagation()}>
              <h4>Notifications</h4>

              {notifications.length === 0 ? (
                <p>No notifications</p>
              ) : (
                [...notifications]
                  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
                  .map(n => (
                    <div key={n._id} className="notif-card">
                      <span>{n.message}</span>

                      <button
                        className="done-btn"
                        onClick={(e) => {
                          e.stopPropagation();   // 🔥 VERY IMPORTANT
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

        {/* HAMBURGER BUTTON */}

        <div
          className="menu-btn"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          ☰
        </div>


        {/* PROFILE */}

        <div className="profile-card">
          <h2>{userData?.name}</h2>
          <p>{userData?.fieldType}</p>
          <p>{userData?.email}</p>
        </div>


        {/* STATUS CARDS */}

        <div className="status-summary">

          <div className="status-card pending-card">
            <h4>Pending</h4>
            <p>{totalPending}</p>
          </div>

          <div className="status-card approved-card">
            <h4>Approved</h4>
            <p>{totalApproved}</p>
          </div>

          <div className="status-card rejected-card">
            <h4>Rejected</h4>
            <p>{totalRejected}</p>
          </div>

        </div>


        {/* DASHBOARD GRID */}

        <div className="dashboard-grid">

          <div className="dashboard-box">
            <h3>💡 Skills</h3>
            <Link to="/add-skill">
              <button className="primary-btn">Add Skill</button>
            </Link>
          </div>

          <div className="dashboard-box">
            <h3>📁 Projects</h3>
            <Link to="/add-project">
              <button className="primary-btn">Add Project</button>
            </Link>
          </div>

          <div className="dashboard-box">
            <h3>💼 Internships</h3>
            <Link to="/add-internship">
              <button className="primary-btn">Add Internship</button>
            </Link>
          </div>

          <div className="dashboard-box">
            <h3>🎓 Certifications</h3>
            <Link to="/add-certification">
              <button className="primary-btn">Add Certification</button>
            </Link>
          </div>

        </div>

      </div>

    </div>

  );
}

export default Dashboard;
