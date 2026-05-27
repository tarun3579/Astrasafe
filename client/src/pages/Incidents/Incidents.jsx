import {

  useEffect,
  useState,

} from "react";

import {
  getIncidents,
} from "../../api/incidentApi";

function Incidents() {

  const [incidents, setIncidents] =
    useState([]);

  /* LOAD */

  useEffect(() => {

    async function fetchIncidents() {

      try {

        const data =
          await getIncidents();

        setIncidents(data);

      } catch (error) {

        console.log(error);

      }

    }

    fetchIncidents();

  }, []);

  /* STATS */

  const totalIncidents =
    incidents.length;

  const criticalIncidents =
    incidents.filter(

      (incident) =>
        incident.severity === "critical"

    ).length;

  return (

    <div className="incidents-page">

      <div className="incidents-card">

        <h1>
          AI Incident History
        </h1>

        {/* STATS */}

        <div className="incident-stats">

          <div className="stat-box">

            <h2>
              {totalIncidents}
            </h2>

            <p>
              Total Incidents
            </p>

          </div>

          <div className="stat-box">

            <h2>
              {criticalIncidents}
            </h2>

            <p>
              Critical Alerts
            </p>

          </div>

        </div>

        {/* INCIDENT LIST */}

        <div className="incident-list">

          {incidents.map((incident) => (

            <div
              key={incident._id}
              className="incident-item"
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

    </div>
  );
}

export default Incidents;