import { useEffect, useState } from "react";
import API_BASE_URL from "../services/api";
import "../styles/admin.css";

function AdminAttendance() {

  const [students, setStudents] = useState([]);
  const [attendanceStatus, setAttendanceStatus] = useState({});

  const today = new Date().toISOString().split("T")[0];

  const [selectedDate, setSelectedDate] = useState(today);
  const [period, setPeriod] = useState("1");

  // Load attendance
  const loadAttendance = async () => {

    const res = await fetch(`${API_BASE_URL}/api/user/admin/all-users`);
    const data = await res.json();

    setStudents(data);

    const statusMap = {};

    data.forEach(user => {

      const record = user.attendance?.records?.find(
        r =>
          String(r.date) === String(selectedDate) &&
          String(r.period) === String(period)
      );

      if (record) {
        statusMap[user._id] = record.status;
      }

    });

    setAttendanceStatus(statusMap);

  };

  useEffect(() => {
    loadAttendance();
  }, [selectedDate, period]);

  // Toggle attendance
  const markAttendance = (id, status) => {

  setAttendanceStatus(prev => {

    const updated = { ...prev };

    // If same button clicked again → remove selection
    if (prev[id] === status) {
      delete updated[id];   // this makes button light again
    } 
    else {
      updated[id] = status;
    }

    return updated;

  });

};

  // Update attendance
  const handleUpdate = async () => {

  await Promise.all(
    students.map(student => {

      const status = attendanceStatus[student._id];

      // If not marked → remove attendance record
      if (!status) {

        return fetch(
          `${API_BASE_URL}/api/user/admin/remove-attendance/${student._id}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              date: selectedDate,
              period
            })
          }
        );

      }

      // Otherwise update attendance
      return fetch(
        `${API_BASE_URL}/api/user/admin/update-attendance/${student._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status,
            date: selectedDate,
            period
          })
        }
      );

    })
  );

  alert("Attendance Updated Successfully");

  await loadAttendance();

};

  return (
    <div className="admin-attendance-wrapper">

      <h2 className="attendance-title">📅 Attendance Management</h2>

      <div className="attendance-controls">

        <div className="control-box">
          <label>Date</label>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
          />
        </div>

        <div className="control-box">
          <label>Period</label>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
          >

            <option value="1">9:00 - 9:50</option>
            <option value="2">9:50 - 10:40</option>
            <option value="3">10:40 - 11:30</option>
            <option value="4">11:30 - 12:20</option>
            <option value="5">1:10 - 2:00</option>
            <option value="6">2:00 - 2:50</option>
            <option value="7">2:50 - 3:40</option>

          </select>
        </div>

      </div>

      <table className="attendance-table">

        <thead>
          <tr>
            <th>Student Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>

          {students.map((stu) => (

            <tr key={stu._id}>

              <td>{stu.name}</td>

              <td className="toggle-container">

                <button
                  className={
                    attendanceStatus[stu._id] === "present"
                      ? "toggle-btn present active"
                      : "toggle-btn present"
                  }
                  onClick={() => markAttendance(stu._id, "present")}
                >
                  ● Present
                </button>

                <button
                  className={
                    attendanceStatus[stu._id] === "absent"
                      ? "toggle-btn absent active"
                      : "toggle-btn absent"
                  }
                  onClick={() => markAttendance(stu._id, "absent")}
                >
                  ● Absent
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      <button className="update-btn" onClick={handleUpdate}>
        Update Attendance
      </button>

    </div>
  );
}

export default AdminAttendance;