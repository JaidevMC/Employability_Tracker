import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../services/api";

function AdminRanking() {

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {

    const loadUsers = async () => {

      try {

        const res = await fetch(`${API_BASE_URL}/api/user/admin/all-users`);
        const data = await res.json();

        console.log("API DATA:", data);

        const usersList = Array.isArray(data) ? data : [];

        const studentsOnly = usersList.filter(u => u.role !== "admin");

        const getScore = (u) => {

          const approvedSkills =
            u.skills?.filter(s => s.approvalStatus === "approved").length || 0;

          const approvedProjects =
            u.projects?.filter(p => p.approvalStatus === "approved").length || 0;

          const approvedInternships =
            u.internships?.filter(i => i.approvalStatus === "approved").length || 0;

          const approvedCertifications =
            u.certifications?.filter(c => c.approvalStatus === "approved").length || 0;

          const total = u.attendance?.totalClasses || 0;
          const attended = u.attendance?.attendedClasses || 0;

          const attendancePercent =
            total > 0 ? (attended / total) * 100 : 0;

          const score =
            approvedSkills * 5 +
            approvedProjects * 10 +
            approvedInternships * 15 +
            approvedCertifications * 5 +
            attendancePercent * 0.5;

          return Math.round(score);
        };

        const ranked = studentsOnly
          .map(u => ({ ...u, score: getScore(u) }))
          .sort((a, b) => b.score - a.score);

        setStudents(ranked);

      } catch (err) {
        console.log("ERROR:", err);
      }

      setLoading(false);
    };

    loadUsers();

  }, []);

  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading Ranking...</h2>;
  }

  if (!students || students.length === 0) {
    return <h2 style={{ padding: "20px" }}>No Students Found</h2>;
  }

  return (
  <div style={{
    padding: "30px",
    background: "linear-gradient(135deg, #eef2ff, #f8fafc)",
    minHeight: "100vh"
  }}>

    <h1 style={{ marginBottom: "20px" }}>🏆 Admin Leaderboard</h1>

    {/* SEARCH */}
    <input
      type="text"
      placeholder="Search student..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        padding: "12px",
        marginBottom: "20px",
        width: "320px",
        borderRadius: "10px",
        border: "1px solid #ccc"
      }}
    />

    {/* TABLE */}
    <table style={{
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: "0 10px"
    }}>

      <thead>
        <tr style={{ background: "#e2e8f0", color: "#1e293b" }}>
            <th style={{ padding: "12px" }}>Rank</th>
            <th style={{ padding: "12px" }}>Name</th>
            <th style={{ padding: "12px" }}>Score</th>
        </tr>
        </thead>

      <tbody>

        {students
          .filter(s =>
            s.name?.toLowerCase().includes(search.toLowerCase())
          )
          .map((s, i) => {

            const rank = i + 1;

            let bg = "#ffffff";
            let medal = "";

            if (rank === 1) {
            bg = "linear-gradient(135deg, #FFD700, #FFF4B0)"; 
            medal = "🥇";
            } else if (rank === 2) {
            bg = "linear-gradient(135deg, #C0C0C0, #E5E7EB)"; 
            medal = "🥈";
            } else if (rank === 3) {
            bg = "linear-gradient(135deg, #CD7F32, #FCD9B6)"; 
            medal = "🥉";
            }

            return (
              <tr
                key={s._id}
                onClick={() => navigate(`/admin/student/${s._id}`)}
                style={{
                  background: bg,
                  cursor: "pointer",
                  transition: "0.2s",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.01)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >

                <td style={{ padding: "14px", fontWeight: "bold" }}>
                  {medal || rank}
                </td>

                <td style={{ padding: "14px", fontWeight: "500" }}>
                  {s.name}
                </td>

                <td style={{
                  padding: "14px",
                  fontWeight: "bold",
                  color: "#1e293b"
                }}>
                  {s.score}
                </td>

              </tr>
            );
          })}

      </tbody>
    </table>

  </div>
);
}

export default AdminRanking;