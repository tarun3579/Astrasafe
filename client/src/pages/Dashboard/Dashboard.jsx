import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  function handleLogout() {

    logout();

    navigate("/login");
  }

  return (

    <div className="dashboard-page">

      <div className="dashboard-card">

        <h1>
          Welcome, {user?.fullName}
        </h1>

        <p>
          AstraSafe AI Protection Dashboard
        </p>

        <div className="dashboard-grid">

          <div className="dashboard-box">
            Emergency SOS
          </div>

          <div className="dashboard-box">
            Live Tracking
          </div>

          <div className="dashboard-box">
            AI Threat Detection
          </div>

          <div className="dashboard-box">
            Safety Analytics
          </div>

        </div>

        <button
          className="auth-btn"
          onClick={handleLogout}
        >
          Logout
        </button>

      </div>

    </div>
  );
}

export default Dashboard;