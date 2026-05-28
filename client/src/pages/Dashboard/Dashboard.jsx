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

import {

  getSafetyScore,

} from "../../utils/safetyUtils";

import dangerZones
from "../../data/dangerZones";

import socket from "../../socket";

import LiveMap
from "../../components/maps/LiveMap";

import EmergencyHeatmap
from "../../components/maps/EmergencyHeatmap";

import SOSButton
from "../../components/safety/SOSButton";

import SOSModal
from "../../components/safety/SOSModal";

import VoiceMonitor
from "../../components/ai/VoiceMonitor";

import SafeRoutePanel
from "../../components/ai/SafeRoutePanel";

import EmergencyFeed
from "../../components/dashboard/EmergencyFeed";

import EmergencyChat
from "../../components/chat/EmergencyChat";

import EmergencyAssistant
from "../../components/ai/EmergencyAssistant";

import AnomalyMonitor
from "../../components/ai/AnomalyMonitor";

import PriorityCenter
from "../../components/ai/PriorityCenter";

import GuardianResponseCenter
from "../../components/dashboard/GuardianResponseCenter";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  /* STATES */

  const [showSOS, setShowSOS] =
    useState(false);

  const [location, setLocation] =
    useState(null);

  const [journeyId, setJourneyId] =
    useState(null);

  const [isJourneyActive, setIsJourneyActive] =
    useState(false);

  /* SAFETY SCORE */

  const safetyScore =
    getSafetyScore(
      location,
      dangerZones
    );

  /* LOGOUT */

  function handleLogout() {

    logout();

    navigate("/login");
  }

  /* MANUAL SOS */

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

  /* AI AUTO SOS */

  async function handleAIPanic() {

    try {

      await createSOS();

      alert(
        "🚨 AI Auto SOS Triggered!"
      );

    } catch (error) {

      console.log(error);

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

      setJourneyId(null);

      setIsJourneyActive(false);

      alert("Journey ended");

    } catch (error) {

      alert("Failed to stop journey");

    }

  }

  /* REALTIME LOCATION */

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

            /* UPDATE UI */

            setLocation(newLocation);

            /* SOCKET */

            socket.emit(
              "send-location",
              newLocation
            );

            try {

              /* SAVE LOCATION */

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

  /* SOCKET RECEIVE */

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

          Welcome,
          {" "}

          {user?.fullName}

        </h1>

        <p>
          AstraSafe AI Protection Dashboard
        </p>

        {/* JOURNEY BUTTONS */}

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

            <h3>
              Emergency SOS
            </h3>

            <p>
              Emergency response ready 🚨
            </p>

          </div>

          <div className="dashboard-box">

            <h3>
              Live Tracking
            </h3>

            <p>
              GPS tracking active 📡
            </p>

          </div>

          <div className="dashboard-box">

            <h3>
              AI Threat Detection
            </h3>

            <p>
              Voice monitoring active 🧠
            </p>

          </div>

          <div className="dashboard-box">

            <h3>
              Safety Analytics
            </h3>

            <p>
              Smart safety insights 📊
            </p>

          </div>

          {/* LOCATION */}

          <div className="dashboard-box">

            <h3>
              Live Location
            </h3>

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

          {/* JOURNEY */}

          <div className="dashboard-box">

            <h3>
              Journey Status
            </h3>

            <p>

              {isJourneyActive

                ? "Journey Active 🚗"

                : "No Active Journey"}

            </p>

          </div>

          {/* SAFETY SCORE */}

          <div className="dashboard-box">

            <h3>
              Safety Score
            </h3>

            <p>

              {safetyScore}
              {" "}
              / 100

            </p>

          </div>

          {/* AI STATUS */}

          <div className="dashboard-box">

            <h3>
              AI Safety Status
            </h3>

            <p>

              {safetyScore > 80

                ? "Safe Area ✅"

                : safetyScore > 50

                ? "Moderate Risk ⚠️"

                : "Danger Zone 🚨"}

            </p>

          </div>

          {/* AI AUTOMATION */}

          <div className="dashboard-box">

            <h3>
              AI Emergency Automation
            </h3>

            <p>
              Auto SOS system active 🤖
            </p>

          </div>

          {/* ROUTING */}

          <div className="dashboard-box">

            <h3>
              AI Navigation Intelligence
            </h3>

            <p>
              Smart route analysis active 🛣️
            </p>

          </div>

          {/* COMMAND CENTER */}

          <div className="dashboard-box">

            <h3>
              Emergency Command Center
            </h3>

            <p>
              Live emergency monitoring active 🚨
            </p>

          </div>

          {/* HEATMAP */}

          <div className="dashboard-box">

            <h3>
              AI Heatmap Intelligence
            </h3>

            <p>
              Realtime risk visualization active 🌍
            </p>

          </div>

          {/* CHAT */}

          <div className="dashboard-box">

            <h3>
              Emergency Communication
            </h3>

            <p>
              Realtime emergency messaging active 💬
            </p>

          </div>

          {/* AI ASSISTANT */}

          <div className="dashboard-box">

            <h3>
              AI Emergency Assistant
            </h3>

            <p>
              Intelligent safety guidance active 🤖
            </p>

          </div>

          {/* ANOMALY */}

          <div className="dashboard-box">

            <h3>
              AI Behavioral Detection
            </h3>

            <p>
              Predictive anomaly monitoring active 🧠
            </p>

          </div>

          {/* PRIORITY */}

          <div className="dashboard-box">

            <h3>
              AI Emergency Priority
            </h3>

            <p>
              Intelligent emergency ranking active 🚨
            </p>

          </div>

          {/* GUARDIAN */}

          <div className="dashboard-box">

            <h3>
              Guardian Coordination
            </h3>

            <p>
              Emergency response workflow active 👨‍👩‍👧
            </p>

          </div>

        </div>

        {/* LIVE MAP */}

        <div className="map-section">

          <h2>
            Live Safety Tracking
          </h2>

          <LiveMap
            location={location}
          />

        </div>

        {/* VOICE */}

        <div className="voice-section">

          <VoiceMonitor
            onPanic={handleAIPanic}
          />

        </div>

        {/* SAFE ROUTE */}

        <div className="safe-route-section">

          <SafeRoutePanel />

        </div>

        {/* COMMAND CENTER */}

        <div className="command-center-section">

          <EmergencyFeed />

        </div>

        {/* HEATMAP */}

        <div className="heatmap-section">

          <EmergencyHeatmap />

        </div>

        {/* CHAT */}

        <div className="chat-section">

          <EmergencyChat />

        </div>

        {/* AI ASSISTANT */}

        <div className="assistant-section">

          <EmergencyAssistant
            safetyScore={safetyScore}
          />

        </div>

        {/* ANOMALY */}

        <div className="anomaly-section">

          <AnomalyMonitor
            safetyScore={safetyScore}
          />

        </div>

        {/* PRIORITY */}

        <div className="priority-section">

          <PriorityCenter
            safetyScore={safetyScore}
          />

        </div>

        {/* GUARDIAN RESPONSE */}

        <div className="guardian-response-section">

          <GuardianResponseCenter />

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

      {/* FLOATING SOS */}

      <SOSButton
        onClick={() =>
          setShowSOS(true)
        }
      />

      {/* SOS MODAL */}

      <SOSModal

        show={showSOS}

        onClose={() =>
          setShowSOS(false)
        }

        onConfirm={activateSOS}

      />

    </div>
  );
}

export default Dashboard;