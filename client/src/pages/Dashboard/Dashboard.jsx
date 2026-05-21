import { useState } from "react";
import { createSOS } from "../../api/emergencyApi";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import SOSButton from "../../components/safety/SOSButton";

import SOSModal from "../../components/safety/SOSModal";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [showSOS, setShowSOS] =
    useState(false);

  function handleLogout() {

    logout();

    navigate("/login");
  }

  async function activateSOS() {

  try {

    const data =
      await createSOS();

    alert(data.message);

    setShowSOS(false);

  } catch (error) {

    alert("SOS failed");

  }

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

      {/* FLOATING SOS */}

      <SOSButton
        onClick={() => setShowSOS(true)}
      />

      {/* MODAL */}

      <SOSModal
        show={showSOS}
        onClose={() => setShowSOS(false)}
        onConfirm={activateSOS}
      />

    </div>
  );
}

export default Dashboard;