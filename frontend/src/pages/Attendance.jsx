import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/dashboard.css";

function Attendance() {

  const today = new Date().toISOString().split("T")[0];

  const [attendance, setAttendance] = useState(null);
  const [selectedDate, setSelectedDate] = useState(today);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  
  useEffect(() => {

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  if (!userId) return;

  const loadAttendance = async () => {
    try {

      const res = await fetch(
        `${API_BASE_URL}/api/user/${userId}`
      );

      const data = await res.json();

      console.log("Attendance Records:", data.attendance?.records);

      setAttendance(data.attendance || null);

    } catch (err) {
      console.error(err);
    }
  };

  loadAttendance();

  const interval = setInterval(loadAttendance, 7000);

  return () => clearInterval(interval);

}, []);



  const total = attendance?.totalClasses || 0;
  const attended = attendance?.attendedClasses || 0;
  const absent = total - attended;

  const percentage =
    total > 0 ? ((attended / total) * 100).toFixed(1) : 0;
    
    console.log("Attendance state:", attendance);
  const periodTimes = {
    "1": "9:00 - 9:50",
    "2": "9:50 - 10:40",
    "3": "10:40 - 11:30",
    "4": "11:30 - 12:20",
    "5": "1:10 - 2:00",
    "6": "2:00 - 2:50",
    "7": "2:50 - 3:40"
  };



  return (

    <div className="student-dashboard">

      <div className="profile-card">
        <h2>📅 Attendance Overview</h2>
        <p>Track your attendance performance</p>
      </div>


      {/* Summary Cards */}
      <div className="dashboard-grid">

        <div className="dashboard-box">
          <h3>Total Classes</h3>
          <p className="att-number">{total}</p>
        </div>

        <div className="dashboard-box present-box">
          <h3>Present</h3>
          <p className="att-number">{attended}</p>
        </div>

        <div className="dashboard-box absent-box">
          <h3>Absent</h3>
          <p className="att-number">{absent}</p>
        </div>
        <div className="dashboard-box percent-box">
          
          <h3>Attendance %</h3>
          <p
            className={`att-number ${
              percentage < 80 ? "low-attendance" : "good-attendance"
            }`}
          >
            {percentage}%
          </p>
        </div>

      </div>


      {/* Date Picker */}
      <div className="attendance-history-header">

        <h3>📖 Attendance History</h3>

        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="calendar-input"
        />

      </div>


      {/* Attendance Table */}
      <table className="attendance-table">

        <thead>
          <tr>
            <th>Date</th>
            <th>Day</th>
            <th>Time</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {Object.keys(periodTimes).map((period) => {

            const record = attendance?.records?.find(
              r =>
                r.date === selectedDate &&
                String(r.period) === String(period)
            );

            return (

              <tr key={period}>

                <td>{selectedDate}</td>

                <td>
                  {new Date(selectedDate).toLocaleDateString(
                    "en-US",
                    { weekday: "long" }
                  )}
                </td>

                <td>{periodTimes[period]}</td>

                <td
                  className={
                    record?.status === "present"
                      ? "present-text"
                      : record?.status === "absent"
                      ? "absent-text"
                      : "notmarked-text"
                  }
                >
                  {(record?.status || "not marked").toUpperCase()}
                </td>

              </tr>

            );

          })}

        </tbody>

      </table>

    </div>

  );

}

export default Attendance;