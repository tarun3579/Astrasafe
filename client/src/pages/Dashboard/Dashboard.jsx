import { useState, useEffect } from "react";

import {

  useNavigate,
  Link,

} from "react-router-dom";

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

/* MAPS */

import LiveMap
from "../../components/maps/LiveMap";

import EmergencyHeatmap
from "../../components/maps/EmergencyHeatmap";

/* SAFETY */

import SOSButton
from "../../components/safety/SOSButton";

import SOSModal
from "../../components/safety/SOSModal";

/* AI */

import VoiceMonitor
from "../../components/ai/VoiceMonitor";

import SafeRoutePanel
from "../../components/ai/SafeRoutePanel";

import EmergencyAssistant
from "../../components/ai/EmergencyAssistant";

import AnomalyMonitor
from "../../components/ai/AnomalyMonitor";

import PriorityCenter
from "../../components/ai/PriorityCenter";

/* DASHBOARD */

import EmergencyFeed
from "../../components/dashboard/EmergencyFeed";

import GuardianResponseCenter
from "../../components/dashboard/GuardianResponseCenter";

/* CHAT */

import EmergencyChat
from "../../components/chat/EmergencyChat";

/* NOTIFICATIONS */

import PushNotification
from "../../components/notifications/PushNotification";

function Dashboard() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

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

  /* AI PANIC */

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

      alert(
        "Failed to start journey"
      );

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

      alert(
        "Failed to stop journey"
      );

    }

  }

  /* LOCATION TRACKING */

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

            setLocation(newLocation);

            socket.emit(
              "send-location",
              newLocation
            );

            try {

              await saveLocation(
                newLocation
              );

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

  /* SOCKET LOCATION */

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

    <div className="enterprise-dashboard">

      {/* SIDEBAR */}

      <aside className="dashboard-sidebar">

        <div>

          <div className="sidebar-logo">

            <h2>
              AstraSafe
            </h2>

            <p>
              AI Protection System
            </p>

          </div>

          {/* NAVIGATION */}

          <nav className="sidebar-nav">

            <Link
              to="/dashboard"
              className="nav-link"
            >

              <div className="nav-item active-nav">

                🏠 Dashboard

              </div>

            </Link>

            <Link
              to="/journeys"
              className="nav-link"
            >

              <div className="nav-item">

                🗺️ Live Tracking

              </div>

            </Link>

            <Link
              to="/incidents"
              className="nav-link"
            >

              <div className="nav-item">

                🚨 Emergency

              </div>

            </Link>

            <Link
              to="/notifications"
              className="nav-link"
            >

              <div className="nav-item">

                🤖 AI Systems

              </div>

            </Link>

            <Link
              to="/guardian-alerts"
              className="nav-link"
            >

              <div className="nav-item">

                👨‍👩‍👧 Guardians

              </div>

            </Link>

            <Link
              to="/profile"
              className="nav-link"
            >

              <div className="nav-item">

                📊 Analytics

              </div>

            </Link>

          </nav>

        </div>

        {/* LOGOUT */}

        <button
          className="logout-btn"
          onClick={handleLogout}
        >

          Logout

        </button>

      </aside>

      {/* MAIN */}

      <main className="dashboard-main">

        {/* HEADER */}

        <header className="dashboard-header">

          <div>

            <h1>

              Welcome,
              {" "}
              {user?.fullName}

            </h1>

            <p>
              AI Emergency Intelligence Center
            </p>

          </div>

          <div className="header-status">

            <span className="status-dot">

            </span>

            System Active

          </div>

        </header>

        {/* JOURNEY */}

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

        {/* GRID */}

        <div className="dashboard-grid">

          <div className="dashboard-box">

            <h3>
              Safety Score
            </h3>

            <h2>
              {safetyScore}/100
            </h2>

          </div>

          <div className="dashboard-box">

            <h3>
              Journey Status
            </h3>

            <h2>

              {isJourneyActive
                ? "ACTIVE"
                : "IDLE"}

            </h2>

          </div>

          <div className="dashboard-box">

            <h3>
              AI Monitoring
            </h3>

            <h2>
              ACTIVE
            </h2>

          </div>

          <div className="dashboard-box">

            <h3>
              Emergency Status
            </h3>

            <h2>
              SECURED
            </h2>

          </div>

        </div>

        {/* LIVE MAP */}

        <section className="dashboard-section">

          <h2>
            Live Tracking
          </h2>

          <LiveMap
            location={location}
          />

        </section>

        {/* VOICE MONITOR */}

        <section className="dashboard-section">

          <VoiceMonitor
            onPanic={handleAIPanic}
          />

        </section>

        {/* SAFE ROUTE */}

        <section className="dashboard-section">

          <SafeRoutePanel />

        </section>

        {/* FEED */}

        <section className="dashboard-section">

          <EmergencyFeed />

        </section>

        {/* HEATMAP */}

        <section className="dashboard-section">

          <EmergencyHeatmap />

        </section>

        {/* CHAT */}

        <section className="dashboard-section">

          <EmergencyChat />

        </section>

        {/* AI ASSISTANT */}

        <section className="dashboard-section">

          <EmergencyAssistant
            safetyScore={safetyScore}
          />

        </section>

        {/* ANOMALY */}

        <section className="dashboard-section">

          <AnomalyMonitor
            safetyScore={safetyScore}
          />

        </section>

        {/* PRIORITY */}

        <section className="dashboard-section">

          <PriorityCenter
            safetyScore={safetyScore}
          />

        </section>

        {/* GUARDIAN */}

        <section className="dashboard-section">

          <GuardianResponseCenter />

        </section>

        {/* PUSH NOTIFICATIONS */}

        <section className="dashboard-section">

          <PushNotification />

        </section>

      </main>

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