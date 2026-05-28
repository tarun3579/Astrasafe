import {

  detectAnomaly,

} from "../../utils/anomalyDetection";

function AnomalyMonitor({

  safetyScore,

}) {

  /* DEMO SPEED */

  const speed = 85;

  const anomaly =

    detectAnomaly(

      speed,
      safetyScore

    );

  return (

    <div className="anomaly-container">

      <h2>
        AI Behavioral Monitoring
      </h2>

      {/* STATUS */}

      <div className="anomaly-status">

        <h3>

          Monitoring Status:
          {" "}

          {anomaly.level.toUpperCase()}

        </h3>

      </div>

      {/* DETAILS */}

      <div className="anomaly-card">

        <p>

          Current Speed:
          {" "}

          {speed}
          {" "}
          km/h

        </p>

        <p>

          Safety Score:
          {" "}

          {safetyScore}

        </p>

        <p>

          AI Analysis:
          {" "}

          {anomaly.message}

        </p>

      </div>

      {/* ALERT */}

      {anomaly.detected && (

        <div className="anomaly-alert">

          🚨
          {" "}

          {anomaly.message}

        </div>

      )}

    </div>
  );
}

export default AnomalyMonitor;