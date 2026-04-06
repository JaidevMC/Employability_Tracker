import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis
} from "recharts";
import { useNavigate } from "react-router-dom";
import "../styles/adminPerformance.css";

function AdminPerformance() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [submissions, setSubmissions] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {

    const loadUsers = async () => {
      const res = await fetch(`${API_BASE_URL}/api/user/admin/all-users`);
      const data = await res.json();
      const usersList = Array.isArray(data[0]) ? data[0] : data;
      const students = usersList.filter((u) => u.role !== "admin");
      setUsers(students);
    };

    const loadSubmissions = async () => {
      const res = await fetch(`${API_BASE_URL}/api/submission/admin/all`);
      const data = await res.json();
      setSubmissions(data);
    };

    Promise.all([loadUsers(), loadSubmissions()])
      .then(() => setLoading(false));

  }, []);

  /* ================= SEARCH ================= */

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayUsers = search ? filteredUsers : users;

  const displaySubs = search
    ? submissions.filter(s =>
      s.name.toLowerCase().includes(search.toLowerCase())
    )
    : submissions;

  /* ================= TOTAL COUNTS ================= */

  const totalSkills = displayUsers.reduce(
    (sum, u) => sum + (u.skills?.length || 0), 0
  );

  const totalProjects = displayUsers.reduce(
    (sum, u) => sum + (u.projects?.length || 0), 0
  );

  const totalInternships = displayUsers.reduce(
    (sum, u) => sum + (u.internships?.length || 0), 0
  );

  const totalCertifications = displayUsers.reduce(
    (sum, u) => sum + (u.certifications?.length || 0), 0
  );

  const totalResumes = displaySubs.filter(s => s.type === "resume").length;
  const totalReports = displaySubs.filter(s => s.type === "report").length;

  const barData = [
    { name: "Skills", value: totalSkills },
    { name: "Projects", value: totalProjects },
    { name: "Internships", value: totalInternships },
    { name: "Certifications", value: totalCertifications },
    { name: "Resume", value: totalResumes },
    { name: "Report", value: totalReports }
  ];

  /* ================= SCORE ================= */

  const getScore = (u) => {

    const approvedSkills = u.skills?.filter(s => s.approvalStatus === "approved").length || 0;
    const approvedProjects = u.projects?.filter(p => p.approvalStatus === "approved").length || 0;
    const approvedInternships = u.internships?.filter(i => i.approvalStatus === "approved").length || 0;
    const approvedCertifications = u.certifications?.filter(c => c.approvalStatus === "approved").length || 0;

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
    const attendancePercent = total > 0 ? (attended / total) * 100 : 0;

    return Math.round(
      approvedSkills * 5 +
      approvedProjects * 10 +
      approvedInternships * 15 +
      approvedCertifications * 5 +
      approvedResume * 10 +
      approvedReport * 10 +
      attendancePercent * 0.5
    );
  };

  /* ================= TOP STUDENTS ================= */

  const topStudents = [...displayUsers]
    .sort((a, b) => getScore(b) - getScore(a))
    .slice(0, 5);

  /* ================= LOW ATTENDANCE ================= */

  const lowAttendance = displayUsers.filter(u => {
    const total = u.attendance?.totalClasses || 0;
    const attended = u.attendance?.attendedClasses || 0;
    const percent = total > 0 ? (attended / total) * 100 : 0;
    return percent < 80;
  });

  /* ================= BREAKDOWN ================= */

  const getBreakdown = () => {

    const base = {
      skills: 0,
      projects: 0,
      internships: 0,
      certifications: 0,
      resume: 0,
      report: 0
    };

    const approved = { ...base };
    const rejected = { ...base };
    const pending = { ...base };

    displayUsers.forEach(u => {

      u.skills?.forEach(s => {
        if (s.approvalStatus === "approved") approved.skills++;
        else if (s.approvalStatus === "rejected") rejected.skills++;
        else pending.skills++;
      });

      u.projects?.forEach(p => {
        if (p.approvalStatus === "approved") approved.projects++;
        else if (p.approvalStatus === "rejected") rejected.projects++;
        else pending.projects++;
      });

      u.internships?.forEach(i => {
        if (i.approvalStatus === "approved") approved.internships++;
        else if (i.approvalStatus === "rejected") rejected.internships++;
        else pending.internships++;
      });

      u.certifications?.forEach(c => {
        if (c.approvalStatus === "approved") approved.certifications++;
        else if (c.approvalStatus === "rejected") rejected.certifications++;
        else pending.certifications++;
      });

    });

    displaySubs.forEach(s => {
      const target =
        s.approvalStatus === "approved"
          ? approved
          : s.approvalStatus === "rejected"
            ? rejected
            : pending;

      if (s.type === "resume") target.resume++;
      if (s.type === "report") target.report++;
    });

    return { approved, rejected, pending };
  };

  const breakdown = getBreakdown();

  const makeChartData = (obj) => [
    { name: "Skills", value: obj.skills },
    { name: "Projects", value: obj.projects },
    { name: "Internships", value: obj.internships },
    { name: "Certifications", value: obj.certifications },
    { name: "Resume", value: obj.resume },
    { name: "Report", value: obj.report }
  ];

  const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#8b5cf6", "#ef4444", "#14b8a6"];
  const maxValue = Math.max(...barData.map(d => d.value));
  const rankedUsers = [...users]
    .sort((a, b) => getScore(b) - getScore(a));

  if (loading) return <h2 style={{ padding: "30px" }}>Loading...</h2>;

  return (

    <div className="admin-performance">

      <h1>Student Performance</h1>

      <input
        type="text"
        placeholder="🔍 Search student..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="perf-search"
      />

      {/* BAR CHART */}
      <div className="perf-section">

        <h2>Overall Counts</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />

            <Bar
              dataKey="value"
              label={{ position: "top", fill: "#fff", fontSize: 12 }}
              isAnimationActive
              animationDuration={1200}
            >
              {barData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                  stroke={entry.value === maxValue ? "#fff" : "none"}
                  strokeWidth={entry.value === maxValue ? 3 : 0}
                />
              ))}
            </Bar>

          </BarChart>
        </ResponsiveContainer>

      </div>
      <div className="perf-section">

        <h2>Top Performing Students</h2>

        {displayUsers.length === 0 ? (
          <p>No students found</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Rank</th>
                <th>Name</th>
                <th>Score</th>
              </tr>
            </thead>

            <tbody>
              {[...displayUsers]
                .sort((a, b) => getScore(b) - getScore(a))
                .slice(0, search ? displayUsers.length : 5)
                .map((s) => {

                  const rank = [...users]
                    .sort((a, b) => getScore(b) - getScore(a))
                    .findIndex(u => String(u._id) === String(s._id)) + 1;

                  return (
                    <tr
                      key={s._id}
                      onClick={() => navigate(`/admin/student/${s._id}`)}
                      style={{ cursor: "pointer" }}
                    >
                      <td>{rank}</td>   {/* ✅ actual rank */}
                      <td>{s.name}</td>
                      <td>{getScore(s)}</td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        )}

      </div>

      {/* LOW ATTENDANCE */}
      {lowAttendance.length > 0 && (
        <div className="perf-section">
          <h2>Low Attendance Students</h2>
          <ul>
            {lowAttendance.map(s => (
              <li key={s._id}>{s.name}</li>
            ))}
          </ul>
        </div>
      )}

      {/* PIE CHARTS */}
      <div className="perf-section">

        <h2>Overall Performance Analytics</h2>

        <div className="chart-row">

          {["approved", "rejected", "pending"].map((type, i) => (
            <div className="chart-box" key={type}>
              <h3>{type.toUpperCase()}</h3>

              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={makeChartData(breakdown[type]).filter(d => d.value > 0)}
                    dataKey="value"
                    outerRadius={100}
                    label={({ name, value }) => `${name} (${value})`}
                  >
                    {makeChartData(breakdown[type]).map((entry, index) => (
                      <Cell key={index} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default AdminPerformance;