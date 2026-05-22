import { useState, useEffect } from "react";

import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { createSOS } from "../../api/emergencyApi";

import { saveLocation } from "../../api/locationApi";

import {

  startJourney,
  updateJourney,
  stopJourney,

} from "../../api/journeyApi";

import socket from "../../socket";

import LiveMap from "../../components/maps/LiveMap";

import SOSButton from "../../components/safety/SOSButton";

import SOSModal from "../../components/safety/SOSModal";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const [showSOS, setShowSOS] =
    useState(false);

  const [location, setLocation] =
    useState(null);

  /* JOURNEY STATES */

  const [journeyId, setJourneyId] =
    useState(null);

  const [isJourneyActive, setIsJourneyActive] =
    useState(false);

  /* LOGOUT */

  function handleLogout() {

    logout();

    navigate("/login");
  }

  /* SOS */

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

  /* START JOURNEY */

  async function handleStartJourney() {

    try {

      const data =
        await startJourney();

      setJourneyId(
        data.journey._id
      );

      setIsJourneyActive(true);

      alert("Journey started");

    } catch (error) {

      alert("Failed to start journey");

    }

  }

  /* STOP JOURNEY */

  async function handleStopJourney() {

    try {

      await stopJourney(journeyId);

      setIsJourneyActive(false);

      setJourneyId(null);

      alert("Journey ended");

    } catch (error) {

      alert("Failed to stop journey");

    }

  }

  /* REALTIME LOCATION TRACKING */

  useEffect(() => {

    if (navigator.geolocation) {

      const watchId =
        navigator.geolocation.watchPosition(

          async (position) => {

            const latitude =
              position.coords.latitude;

            const longitude =
              position.coords.longitude;

            const newLocation = {
              latitude,
              longitude,
            };

            /* UPDATE STATE */

            setLocation(newLocation);

            /* SOCKET */

            socket.emit(
              "send-location",
              newLocation
            );

            /* SAVE LOCATION */

            try {

              await saveLocation(
                newLocation
              );

              /* UPDATE JOURNEY */

              if (
                isJourneyActive &&
                journeyId
              ) {

                await updateJourney(
                  journeyId,
                  newLocation
                );

              }

            } catch (error) {

              console.log(error);

            }

          },

          (error) => {

            console.log(error);

          },

          {
            enableHighAccuracy: true,
          }

        );

      return () => {

        navigator.geolocation.clearWatch(
          watchId
        );

      };

    }

  }, [isJourneyActive, journeyId]);

  /* RECEIVE LIVE LOCATION */

  useEffect(() => {

    socket.on(
      "receive-location",
      (data) => {

        setLocation(data);

      }
    );

    return () => {

      socket.off("receive-location");

    };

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

        {/* JOURNEY CONTROLS */}

        <div className="journey-controls">

          {!isJourneyActive ? (

            <button
              className="start-btn"
              onClick={handleStartJourney}
            >
              Start Journey
            </button>

          ) : (

            <button
              className="stop-btn"
              onClick={handleStopJourney}
            >
              Stop Journey
            </button>

          )}

        </div>

        {/* DASHBOARD GRID */}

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

          {/* LIVE LOCATION */}

          <div className="dashboard-box">

            <h3>Live Location</h3>

            {location ? (

              <p>

                Lat:
                {" "}
                {location.latitude.toFixed(4)}

                <br />

                Long:
                {" "}
                {location.longitude.toFixed(4)}

              </p>

            ) : (

              <p>
                Fetching location...
              </p>

            )}

          </div>

          {/* TRACKING STATUS */}

          <div className="dashboard-box">

            <h3>Tracking Status</h3>

            <p>
              Live tracking active 📡
            </p>

          </div>

          {/* JOURNEY STATUS */}

          <div className="dashboard-box">

            <h3>Journey Status</h3>

            <p>

              {isJourneyActive
                ? "Journey Active 🚗"
                : "No Active Journey"}

            </p>

          </div>

        </div>

        {/* MAP */}

        <div className="map-section">

          <h2>
            Live Safety Tracking
          </h2>

          <LiveMap location={location} />

        </div>

        {/* LOGOUT */}

        <button
          className="auth-btn"
          onClick={handleLogout}
          style={{
            marginTop: "30px",
            maxWidth: "200px",
          }}
        >
          Logout
        </button>

      </div>

      {/* SOS BUTTON */}

      <SOSButton
        onClick={() => setShowSOS(true)}
      />

      {/* SOS MODAL */}

      <SOSModal
        show={showSOS}
        onClose={() => setShowSOS(false)}
        onConfirm={activateSOS}
      />

    </div>
  );
}

export default Dashboard;