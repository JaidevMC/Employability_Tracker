import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Dashboard() {
  const [userData, setUserData] = useState(null);
  const user = JSON.parse(localStorage.getItem("user"));

  // Fetch user data
  useEffect(() => {
    fetch(`http://127.0.0.1:5000/api/user/${user.id}`)
      .then(res => res.json())
      .then(data => setUserData(data));
  }, []);

  // Delete skill
  const handleDelete = async (skillId) => {
    await fetch(
      `http://127.0.0.1:5000/api/user/delete-skill/${user.id}/${skillId}`,
      { method: "DELETE" }
    );

    // Refresh data
    const updated = await fetch(
      `http://127.0.0.1:5000/api/user/${user.id}`
    );
    const data = await updated.json();
    setUserData(data);
  };

  return (
    <div className="page">

      {/* Profile Section */}
      <div className="profile">
        <h3>Employee Profile</h3>
        <p><strong>Name:</strong> {userData?.name}</p>
        <p><strong>Field type:</strong> {userData?.fieldType}</p>
        <p><strong>Email:</strong> {userData?.email}</p>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">

        {/* Skills Box */}
        <div className="dashboard-box">
          <h3>Skills</h3>

          <Link to="/add-skill">
            <button className="add-btn">Add Skill</button>
          </Link>
          <Link to="/saved-skills">
          <button className="add-btn" style={{ marginLeft: "10px" }}>
            Saved Details
          </button>
          </Link>
        </div>
        
        {/* PROJECTS */}
        <div className="dashboard-box">
          <h3>Projects</h3>

          <Link to="/add-project">
            <button className="add-btn">Add Project</button>
          </Link>

          <Link to="/saved-projects">
            <button className="add-btn" style={{ marginLeft: "10px" }}>
              Saved Details
            </button>
          </Link>
        </div>


        {/* INTERNSHIPS */}
        <div className="dashboard-box">
          <h3>Internships</h3>

          <Link to="/add-internship">
            <button className="add-btn">Add Internship</button>
          </Link>

          <Link to="/saved-internships">
            <button className="add-btn" style={{ marginLeft: "10px" }}>
              Saved Details
            </button>
          </Link>
        </div>


        {/* CERTIFICATIONS */}
        <div className="dashboard-box">
          <h3>Certifications</h3>

          <Link to="/add-certification">
            <button className="add-btn">Add Certification</button>
          </Link>

          <Link to="/saved-certifications">
            <button className="add-btn" style={{ marginLeft: "10px" }}>
              Saved Details
            </button>
          </Link>
        </div>

        {/* Performance Box */}
        <div className="dashboard-box">
          <h3>Performance Summary</h3>
          <Link to="/score">
            <button className="add-btn">View Performance</button>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
