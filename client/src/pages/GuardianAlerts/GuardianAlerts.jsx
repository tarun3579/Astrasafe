import {

  useEffect,
  useState,

} from "react";

import {

  getGuardianAlerts,

} from "../../api/guardianAlertApi";

function GuardianAlerts() {

  const [alerts, setAlerts] =
    useState([]);

  /* LOAD */

  useEffect(() => {

    async function fetchAlerts() {

      try {

        const data =
          await getGuardianAlerts();

        setAlerts(data);

      } catch (error) {

        console.log(error);

      }

    }

    fetchAlerts();

  }, []);

  return (

    <div className="guardian-page">

      <div className="guardian-card">

        <h1>
          Guardian Alerts
        </h1>

        <div className="guardian-grid">

          {alerts.map((alert) => (

            <div
              key={alert._id}
              className="guardian-alert-box"
            >

              <h3>
                Guardian Alert 🚨
              </h3>

              <p>

                Contact:
                {" "}

                {alert.contact?.name}

              </p>

              <p>
                {alert.message}
              </p>

              <span>
                Status:
                {" "}
                {alert.status}
              </span>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default GuardianAlerts;