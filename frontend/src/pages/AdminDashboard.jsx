import { useEffect, useState } from "react";

function AdminDashboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
  fetch("http://127.0.0.1:5000/api/user/admin/all-users")
    .then(res => res.json())
    .then(data => {
      console.log("ADMIN USERS:", data);
      setUsers(data);
    })
    .catch(err => console.log(err));
}, []);


  const totalEmployees = users.length;

  const totalSkills = users.reduce(
    (sum, user) => sum + (user.skills?.length || 0),
    0
  );

  const totalProjects = users.reduce(
    (sum, user) => sum + (user.projects?.length || 0),
    0
  );

  const totalInternships = users.reduce(
    (sum, user) => sum + (user.internships?.length || 0),
    0
  );

  const totalCertifications = users.reduce(
    (sum, user) => sum + (user.certifications?.length || 0),
    0
  );

  return (
    <div className="saved-container">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-grid">

        <div className="dashboard-box">
          <h3>Total Employees</h3>
          <p>{totalEmployees}</p>
        </div>

        <div className="dashboard-box">
          <h3>Total Skills</h3>
          <p>{totalSkills}</p>
        </div>

        <div className="dashboard-box">
          <h3>Total Projects</h3>
          <p>{totalProjects}</p>
        </div>

        <div className="dashboard-box">
          <h3>Total Internships</h3>
          <p>{totalInternships}</p>
        </div>

        <div className="dashboard-box">
          <h3>Total Certifications</h3>
          <p>{totalCertifications}</p>
        </div>

      </div>

      <h3 style={{ marginTop: "30px" }}>Employee List</h3>

      {users.map(user => (
        <div key={user._id} className="skill-card">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Field:</strong> {user.fieldType}</p>
          <p><strong>Skills:</strong> {user.skills?.length || 0}</p>
          <p><strong>Projects:</strong> {user.projects?.length || 0}</p>
          <p><strong>Internships:</strong> {user.internships?.length || 0}</p>
          <p><strong>Certifications:</strong> {user.certifications?.length || 0}</p>

        </div>
      ))}

    </div>
  );
}

export default AdminDashboard;
