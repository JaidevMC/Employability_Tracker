import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/ranking.css";

function Ranking() {

  const [students, setStudents] = useState([]);
  const [myRank, setMyRank] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  useEffect(() => {

    const loadUsers = async () => {

      const res = await fetch(`${API_BASE_URL}/api/user/admin/all-users`);
      const data = await res.json();

      const usersList = Array.isArray(data[0]) ? data[0] : data;
      const studentsOnly = usersList.filter(u => u.role !== "admin");

      // SCORE FUNCTION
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

      const index = ranked.findIndex(u => u._id === userId);
      setMyRank(index + 1);

    };

    loadUsers();

  }, []);

  return (
    <div className="ranking-page">

      <h1>🏆 My Ranking</h1>

      {/* MY RANK */}
      <div className="my-rank-card">
        <h2>Your Rank</h2>
        <p>#{myRank}</p>
      </div>

      {/* LEADERBOARD */}
      <div className="ranking-table">

        <h2>Top Students</h2>

        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>Name</th>
              <th>Score</th>
            </tr>
          </thead>

          <tbody>
            {students.slice(0, 10).map((s, i) => (
              <tr
                key={s._id}
                className={s._id === userId ? "highlight-row" : ""}
              >
                <td>{i + 1}</td>
                <td>{s.name}</td>
                <td>{s.score}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Ranking;