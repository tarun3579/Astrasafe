import { useState } from "react";
import { createSOS } from "../../api/emergencyApi";
import { useNavigate } from "react-router-dom";
import LiveMap from "../../components/maps/LiveMap";
import { useAuth } from "../../context/AuthContext";

import SOSButton from "../../components/safety/SOSButton";

import SOSModal from "../../components/safety/SOSModal";
import { useEffect, } from "react";
import { saveLocation, } from "../../api/locationApi";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [showSOS, setShowSOS] =
    useState(false);
  const [location, setLocation] =
    useState(null);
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
  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(

        async (position) => {

          const latitude =
            position.coords.latitude;

          const longitude =
            position.coords.longitude;

          setLocation({
            latitude,
            longitude,
          });

          try {

            await saveLocation({
              latitude,
              longitude,
            });

          } catch (error) {

            console.log(error);

          }

        }

      );

    }

  }, []);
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
          <div className="dashboard-box">

            <h3>Live Location</h3>

            {location ? (

              <p>

                Lat:
                {location.latitude.toFixed(4)}

                <br />

                Long:
                {location.longitude.toFixed(4)}

              </p>

            ) : (

              <p>Fetching location...</p>

            )}

          </div>
          <div className="map-section">

            <h2>Live Safety Tracking</h2>

            <LiveMap location={location} />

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