import {

  useEffect,
  useState,

} from "react";

import {
  getIncidents,
} from "../../api/incidentApi";

function EmergencyFeed() {

  const [incidents, setIncidents] =
    useState([]);

  /* LOAD INCIDENTS */

  async function loadIncidents() {

    try {

      const data =
        await getIncidents();

      setIncidents(data);

    } catch (error) {

      console.log(error);

    }

  }

  useEffect(() => {

    loadIncidents();

    /* AUTO REFRESH */

    const interval =

      setInterval(() => {

        loadIncidents();

      }, 5000);

    return () =>
      clearInterval(interval);

  }, []);

  /* ACTIVE */

  const activeEmergencies =

    incidents.filter(

      (incident) =>

        incident.severity ===
        "critical"

    );

  return (

    <div className="emergency-feed">

      <h2>
        Live Emergency Feed
      </h2>

      {/* STATS */}

      <div className="feed-stats">

        <div className="feed-box">

          <h3>
            {incidents.length}
          </h3>

          <p>
            Total Incidents
          </p>

        </div>

        <div className="feed-box">

          <h3>
            {activeEmergencies.length}
          </h3>

          <p>
            Active Emergencies
          </p>

        </div>

      </div>

      {/* LIVE FEED */}

      <div className="feed-list">

        {incidents.map((incident) => (

          <div
            key={incident._id}
            className={`feed-item ${
              incident.severity ===
              "critical"

                ? "critical-feed"

                : ""
            }`}
          >

            <h3>
              {incident.title}
            </h3>

            <p>
              {incident.description}
            </p>

            <span>

              Severity:
              {" "}

              {incident.severity}

            </span>

          </div>

        ))}

      </div>

    </div>
  );
}

export default EmergencyFeed;