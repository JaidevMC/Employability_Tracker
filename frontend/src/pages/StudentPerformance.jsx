import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import {
  PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from "recharts";
import "../styles/studentPerformance.css";

function StudentPerformance() {

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  const [userData, setUserData] = useState(null);
  const [resumeCount, setResumeCount] = useState(0);
  const [reportCount, setReportCount] = useState(0);
  const [selectedExp, setSelectedExp] = useState(0);

  useEffect(() => {

    fetch(`${API_BASE_URL}/api/user/${userId}`)
      .then(res => res.json())
      .then(setUserData);

    fetch(`${API_BASE_URL}/api/submission/user/${userId}`)
      .then(res => res.json())
      .then(data => {
        setResumeCount(data.filter(d => d.type === "resume" && d.approvalStatus === "approved").length);
        setReportCount(data.filter(d => d.type === "report" && d.approvalStatus === "approved").length);
      });

    fetch(`${API_BASE_URL}/api/experience/user/${userId}`)
      .then(res => res.json())
      .then(data => {
        setSelectedExp(data.filter(d => d.status === "selected").length);
      });

  }, []);

  if (!userData) return <h2>Loading...</h2>;

  /* ===== COUNTS ===== */
  const skills = userData.skills?.length || 0;
  const projects = userData.projects?.length || 0;
  const internships = userData.internships?.length || 0;
  const certifications = userData.certifications?.length || 0;

  const attendancePercent =
    userData.attendance?.totalClasses > 0
      ? ((userData.attendance.attendedClasses / userData.attendance.totalClasses) * 100).toFixed(1)
      : 0;

  /* ===== SCORE ===== */
  const score = Math.min(Math.round(
    skills * 5 +
    projects * 10 +
    internships * 15 +
    certifications * 5 +
    attendancePercent * 0.5 +
    resumeCount * 10 +
    reportCount * 10 +
    selectedExp * 20
  ), 100);

  /* ===== COLORS ===== */
  const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#8b5cf6"];
  const approvedSkills =
    userData.skills?.filter(s => s.approvalStatus === "approved").length || 0;

  const approvedProjects =
    userData.projects?.filter(p => p.approvalStatus === "approved").length || 0;

  const approvedInternships =
    userData.internships?.filter(i => i.approvalStatus === "approved").length || 0;

  const approvedCertifications =
    userData.certifications?.filter(c => c.approvalStatus === "approved").length || 0;

  const rejectedSkills =
    userData.skills?.filter(s => s.approvalStatus === "rejected").length || 0;

  const rejectedProjects =
    userData.projects?.filter(p => p.approvalStatus === "rejected").length || 0;

  const rejectedInternships =
    userData.internships?.filter(i => i.approvalStatus === "rejected").length || 0;

  const rejectedCertifications =
    userData.certifications?.filter(c => c.approvalStatus === "rejected").length || 0;


  const pendingSkills =
    userData.skills?.filter(s => s.approvalStatus === "pending").length || 0;

  const pendingProjects =
    userData.projects?.filter(p => p.approvalStatus === "pending").length || 0;

  const pendingInternships =
    userData.internships?.filter(i => i.approvalStatus === "pending").length || 0;

  const pendingCertifications =
    userData.certifications?.filter(c => c.approvalStatus === "pending").length || 0;


  /* ===== CHART DATA ===== */

  const approvedPie = [
    { name: "Skills", value: approvedSkills },
    { name: "Projects", value: approvedProjects },
    { name: "Internships", value: approvedInternships },
    { name: "Certifications", value: approvedCertifications }
  ];

  const rejectedPie = [
    { name: "Skills", value: rejectedSkills },
    { name: "Projects", value: rejectedProjects },
    { name: "Internships", value: rejectedInternships },
    { name: "Certifications", value: rejectedCertifications }
  ];

  const pendingPie = [
    { name: "Skills", value: pendingSkills },
    { name: "Projects", value: pendingProjects },
    { name: "Internships", value: pendingInternships },
    { name: "Certifications", value: pendingCertifications }
  ];


  const barData = [
    { name: "Resume", value: resumeCount },
    { name: "Report", value: reportCount },
    { name: "Selected", value: selectedExp }
  ];

  return (
    <div className="student-performance">

      <h1>🚀 Employability Dashboard</h1>

      {/* ===== SCORE ===== */}
      <div className="score-card">
        <h3>Overall Score</h3>

        <div
          className="progress-circle"
          style={{ "--value": `${score}%` }}
        >
          <span>{score}%</span>
        </div>

        <p>
          {score < 40 && "⚠ Needs Improvement"}
          {score >= 40 && score < 90 && "⚡ Moderate Profile"}
          {score >= 90 && "🔥 Strong Candidate"}
        </p>
      </div>

      {/* ===== QUICK STATS ===== */}
      <div className="mini-grid">
        <div>📄 Resume: {resumeCount}</div>
        <div>📑 Reports: {reportCount}</div>
        <div>🎯 Selected: {selectedExp}</div>
        <div>📊 Attendance: {attendancePercent}%</div>
      </div>

      {/* ===== CORE PROFILE ===== */}
      <div className="perf-grid">
        <div>Skills: {skills}</div>
        <div>Projects: {projects}</div>
        <div>Internships: {internships}</div>
        <div>Certifications: {certifications}</div>
      </div>

      {/* ===== CHARTS ===== */}
      <div className="chart-section">

        {/* 🟢 APPROVED */}
        <div className="chart-card">
          <h3>Approved</h3>

          <PieChart width={320} height={260}>
            <Pie
              data={approvedPie.filter(d => d.value > 0)}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={65}
              paddingAngle={3}
              label={({ name, value, cx, cy, midAngle, innerRadius, outerRadius }) => {
                const RADIAN = Math.PI / 180;
                const radius = outerRadius + 20;
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#22c55e"
                    textAnchor={x > cx ? "start" : "end"}
                    dominantBaseline="central"
                    style={{ fontSize: "12px" }}
                  >
                    {name}: {value}
                  </text>
                );
              }}
              labelLine={true}
            >
              {approvedPie.map((_, i) => (
                <Cell key={i} fill="#22c55e" />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* 🔴 REJECTED */}
        <div className="chart-card">
          <h3>Rejected</h3>

          <PieChart width={320} height={260}>
            <Pie
              data={rejectedPie.filter(d => d.value > 0)}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={65}
              paddingAngle={3}
              label={({ name, value, cx, cy, midAngle, innerRadius, outerRadius }) => {
                const RADIAN = Math.PI / 180;
                const radius = outerRadius + 20;
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#ef4444"
                    textAnchor={x > cx ? "start" : "end"}
                    dominantBaseline="central"
                    style={{ fontSize: "12px" }}
                  >
                    {name}: {value}
                  </text>
                );
              }}
              labelLine={true}
            >
              {rejectedPie.map((_, i) => (
                <Cell key={i} fill="#ef4444" />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

        {/* 🟡 PENDING */}
        <div className="chart-card">
          <h3>Pending</h3>

          <PieChart width={320} height={260}>
            <Pie
              data={pendingPie.filter(d => d.value > 0)}
              dataKey="value"
              cx="50%"
              cy="50%"
              outerRadius={65}
              paddingAngle={3}
              label={({ name, value, cx, cy, midAngle, innerRadius, outerRadius }) => {
                const RADIAN = Math.PI / 180;
                const radius = outerRadius + 20;
                const x = cx + radius * Math.cos(-midAngle * RADIAN);
                const y = cy + radius * Math.sin(-midAngle * RADIAN);

                return (
                  <text
                    x={x}
                    y={y}
                    fill="#facc15"
                    textAnchor={x > cx ? "start" : "end"}
                    dominantBaseline="central"
                    style={{ fontSize: "12px" }}
                  >
                    {name}: {value}
                  </text>
                );
              }}
              labelLine={true}
            >
              {pendingPie.map((_, i) => (
                <Cell key={i} fill="#facc15" />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>

      </div>
      {/* BAR */}
      <div className="chart-card">
        <h3>Placement Progress</h3>

        <BarChart width={350} height={250} data={barData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />

          <Bar dataKey="value" label>
            {barData.map((entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Bar>

        </BarChart>
      </div>



      {/* ===== SMART SUGGESTIONS ===== */}
      <div className="suggestions">

        <h2>🧠 Smart Suggestions</h2>

        <ul>
          {selectedExp === 0 && <li>🚫 No interview success — focus on coding + mock interviews</li>}
          {projects < 3 && <li>⚡ Build at least 3 strong projects</li>}
          {internships === 0 && <li>💼 Apply for internships to gain experience</li>}
          {resumeCount === 0 && <li>📄 Upload resume for review</li>}
          {reportCount < 2 && <li>📑 Submit more reports for improvement</li>}
          {attendancePercent <= 80 && <li>📊 Improve attendance consistency</li>}
        </ul>

      </div>

    </div>
  );
}

export default StudentPerformance;